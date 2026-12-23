import { describe, expect, it } from 'vitest';
import type { Answer, Request } from '../../extension/src/jira.js';
import { boardAddressOf, boardOf, GITHUB_API, pointsFields, readBoard, writePoints } from '../../extension/src/github.js';
import { keptEstimates, nameOf, newRoomId, pendingOf, roomAddress, storedWithout } from '../../extension/src/room.js';
import { trackerName, trackerOf } from '../../extension/src/trackers.js';
import { WORDS, named } from '../../extension/src/words.js';
import { mergeHistory } from '#lib/history.ts';
import { ticketsOf } from '#lib/import-tickets.ts';

const PROJECT = 'https://github.com/orgs/acme/projects/7';
const SPRINT = `${PROJECT}/views/3`;
const ESTIMATE = 464684619;
const TODO = { id: 'f75ad846', name: 'Todo' };
const DONE = { id: '98236657', name: 'Done' };

type Item = { id: number; title: string; type?: string; state?: string; url?: string; status?: string };

const ITEMS: Item[] = [
  { id: 101, title: 'Refund by card', type: 'Issue', state: 'open', url: 'https://github.com/Acme/shop/issues/12' },
  { id: 102, title: 'Refund by transfer', type: 'Issue', state: 'open', url: 'https://github.com/partner/bank/issues/3' },
  { id: 103, title: 'Receipt « PDF »' },
];

/** The answers of a Project page, as github.com gave them on 2026-12-23, down to what the extension reads. */
function simulatedGitHub(options: { items?: Item[]; columns?: object[]; filter?: string | null; refuse?: number; page?: number } = {}) {
  const calls: { path: string; method: string; body: unknown }[] = [];
  const items = options.items ?? ITEMS;
  const column = (id: number, name: string, dataType = 'number') => ({ id, name, dataType, userDefined: true, settings: null });
  const node = ({ id, title, type = 'DraftIssue', state, url, status = TODO.id }: Item, estimate: number | null = null) => ({
    id,
    contentType: type,
    ...(state && { state }),
    content: { id: 1, ...(url && { url }) },
    memexProjectColumnValues: [
      { memexProjectColumnId: 'Title', value: { title: { raw: title, html: title } } },
      { memexProjectColumnId: 'Status', value: { id: status } },
      { memexProjectColumnId: ESTIMATE, value: estimate === null ? null : { value: estimate } },
    ],
  });
  const project = {
    memexProject: { id: 29589356, number: 7 },
    memexProjectAllColumns: [
      { id: 'Title', name: 'Title', dataType: 'title', userDefined: false, settings: null },
      { id: 'Status', name: 'Status', dataType: 'singleSelect', userDefined: false, settings: { options: [TODO, DONE] } },
      ...(options.columns ?? [column(1, 'Budget'), column(ESTIMATE, 'Estimate'), column(2, 'Size', 'singleSelect')]),
    ],
    memexViews: [{ number: 1, filter: null }, { number: 3, filter: options.filter === undefined ? 'iteration:@current' : options.filter }],
  };
  const request: Request = async (path, init) => {
    calls.push({ path, method: init?.method ?? 'GET', body: init ? JSON.parse(init.body) : null });
    if (path === '/orgs/acme/projects/beta/7/refresh') return { status: 200, body: project };
    const url = new URL(path, 'https://github.com');
    if (url.pathname === '/memexes/29589356/paginated_items') {
      const from = Number(url.searchParams.get('after') ?? 0);
      const to = from + (options.page ?? 100);
      return { status: 200, body: { nodes: items.slice(from, to).map((item) => node(item)), pageInfo: { hasNextPage: to < items.length, endCursor: String(to) } } };
    }
    expect([url.pathname, init?.method]).toEqual(['/memexes/29589356/items', 'PUT']);
    const { memexProjectItemId: id, memexProjectColumnValues: [{ value }] } = JSON.parse(init?.body ?? '');
    const item = items.find((each) => each.id === id);
    if (!item || id === options.refuse) return { status: 404, body: null };
    return { status: 200, body: { memexProjectItem: node(item, value) } };
  };
  const writes = () => calls.filter(({ method }) => method === 'PUT').map(({ body }) => body);
  return { request, calls, writes };
}

function boardAt(address: string) {
  const board = boardOf(address);
  if (!board) throw new Error(`not read: ${address}`);
  return board;
}

const linkOf = (id: number) => `${PROJECT}?pane=issue&itemId=${id}`;
const written = (id: number, value: number) => ({ memexProjectItemId: id, memexProjectColumnValues: [{ memexProjectColumnId: ESTIMATE, value }] });
const queryOf = ({ path }: { path: string }) => new URL(path, PROJECT).searchParams;

describe('a GitHub Project goes to a room and its estimates come back', () => {
  it('opens a room with the issues and drafts, each with its key and link, and writes after confirmation', async () => {
    const github = simulatedGitHub();
    const board = boardAt(SPRINT);
    const tickets = (await readBoard(github.request, board)) ?? [];
    const stories = ticketsOf(new URL(roomAddress(newRoomId(), tickets)).hash);
    expect(stories).toEqual([
      { key: 'shop#12', url: linkOf(101), title: 'Refund by card' },
      { key: 'partner/bank#3', url: linkOf(102), title: 'Refund by transfer' },
      { key: 'draft-3', url: linkOf(103), title: 'Receipt « PDF »' },
    ]);

    const cards = ['5', '½', '?'];
    const stored = JSON.stringify(mergeHistory([], stories.map((story, i) => ({ ...story, estimate: cards[i] }))));
    const kept = keptEstimates(pendingOf(stored, tickets.map(({ key }) => key), tickets.map(({ url }) => url)), board.origin);
    expect(kept.map(({ key, points }) => [key, points])).toEqual([['shop#12', 5], ['partner/bank#3', 0.5], ['draft-3', null]]);

    // The key of a draft names nothing in the project: the popup shows its title.
    expect(kept.map(nameOf)).toEqual(['shop#12', 'partner/bank#3', 'Receipt « PDF »']);

    const { fields: [field], identified } = await pointsFields(github.request, board);
    expect([field, identified]).toEqual([{ id: String(ESTIMATE), name: 'Estimate' }, true]);
    expect(github.writes()).toEqual([]);

    const estimates = kept.flatMap(({ key, url, points }) => (points === null ? [] : [{ key, url, points }]));
    expect(await writePoints(github.request, field, estimates, board)).toEqual([
      { key: 'shop#12', status: 204, points: 5 }, { key: 'partner/bank#3', status: 204, points: 0.5 },
    ]);
    // Each body names one item and the points field alone.
    expect(github.writes()).toEqual([written(101, 5), written(102, 0.5)]);
    expect(storedWithout(stored, board.origin)).toBeNull();
  });

  it('says which item GitHub refused, and still writes the others', async () => {
    const field = { id: String(ESTIMATE), name: 'Estimate' };
    const estimates = [{ key: 'shop#12', url: linkOf(101), points: 5 }, { key: 'draft-3', url: linkOf(103), points: 3 }];
    expect(await writePoints(simulatedGitHub({ refuse: 101 }).request, field, estimates, boardAt(SPRINT))).toEqual([
      { key: 'shop#12', status: 404 }, { key: 'draft-3', status: 204, points: 3 },
    ]);
    const signedOut: Request = async () => ({ status: 404, body: null });
    expect((await writePoints(signedOut, field, estimates, boardAt(SPRINT))).map(({ status }) => status)).toEqual([403, 403]);
  });

  it('does not take as written an answer that does not carry the value back', async () => {
    const github = simulatedGitHub();
    const silent: Request = async (path, init) => (init ? { status: 200, body: {} } : github.request(path));
    const estimates = [{ key: 'shop#12', url: linkOf(101), points: 5 }];
    expect(await writePoints(silent, { id: String(ESTIMATE), name: 'Estimate' }, estimates, boardAt(SPRINT))).toEqual([{ key: 'shop#12', status: 400 }]);
  });

  it('never writes to an item the extension did not send to the room', () => {
    const stored = JSON.stringify([{ key: 'shop#12', url: linkOf(999), title: 'A', estimate: '3' }]);
    expect(pendingOf(stored, ['shop#12'], [linkOf(101)])).toBe('[]');
    expect(keptEstimates(stored, 'https://github.com/orgs/acme/projects/70')).toEqual([]);
  });
});

describe('the GitHub view on screen', () => {
  it('is read from the addresses of a project, and nothing elsewhere', () => {
    expect(boardAt('https://github.com/orgs/Acme/projects/7/views/3?pane=info')).toEqual({ origin: PROJECT, id: '7', view: 3, filter: null });
    expect(boardAt('https://github.com/users/ann/projects/1')).toEqual({ origin: 'https://github.com/users/ann/projects/1', id: '1', view: null, filter: null });
    expect(boardAddressOf(`${SPRINT}?filterQuery=x#y`)).toBe(SPRINT);
    for (const address of ['', 'https://github.com/acme/shop/issues', `${PROJECT}/insights`, `${PROJECT}/settings`, 'http://github.com/orgs/acme/projects/7', 'https://github.com.example.com/orgs/acme/projects/7']) {
      expect(boardOf(address), address).toBeNull();
    }
  });

  it.each([
    [SPRINT, '(iteration:@current) is:issue is:open'],
    [PROJECT, 'is:issue is:open'],
    [`${SPRINT}?filterQuery=${encodeURIComponent('label:a OR label:b')}`, '(label:a OR label:b) is:issue is:open'],
  ])('asks %s for what its filter shows, open issues alone', async (address, q) => {
    const github = simulatedGitHub();
    await readBoard(github.request, boardAt(address));
    expect(queryOf(github.calls[1]).get('q')).toBe(q);
  });

  it('leaves out a closed issue, a pull request, a hidden item and a draft that is done', async () => {
    const github = simulatedGitHub({ items: [
      { id: 1, title: 'Closed', type: 'Issue', state: 'closed', url: 'https://github.com/acme/shop/issues/1' },
      { id: 2, title: 'Pull', type: 'PullRequest', state: 'open', url: 'https://github.com/acme/shop/pull/2' },
      { id: 3, title: 'Hidden', type: 'RedactedItem' },
      { id: 4, title: 'Finished', status: DONE.id },
      { id: 5, title: 'Left' },
    ] });
    expect((await readBoard(github.request, boardAt(SPRINT)))?.map(({ key }) => key)).toEqual(['draft-1']);
  });

  it('keeps a key the room can hold when the name of the repository is long', async () => {
    const url = `https://github.com/acme/${'r'.repeat(60)}/issues/1`;
    const github = simulatedGitHub({ items: [{ id: 9, title: 'A', type: 'Issue', state: 'open', url }] });
    expect((await readBoard(github.request, boardAt(SPRINT)))?.[0].key).toBe('item#9');
  });

  it('reads every page up to a hundred', async () => {
    const github = simulatedGitHub({ page: 50, items: Array.from({ length: 120 }, (_, n) => ({ id: n + 1, title: `Story ${n + 1}` })) });
    expect(await readBoard(github.request, boardAt(SPRINT))).toHaveLength(100);
    expect(github.calls.slice(1).map((call) => queryOf(call).get('after'))).toEqual([null, '50']);
  });

  it('fails rather than show an empty or partial view', async () => {
    const github = simulatedGitHub();
    const listing = (answer: Answer): Request => async (path) => (path.includes('paginated_items') ? answer : github.request(path));
    expect(await readBoard(async () => ({ status: 404, body: null }), boardAt(SPRINT))).toBeNull();
    expect(await readBoard(github.request, boardAt(`${PROJECT}/views/8`))).toBeNull();
    expect(await readBoard(listing({ status: 200, body: null }), boardAt(SPRINT))).toBeNull();
    expect(await readBoard(listing({ status: 200, body: { nodes: [], pageInfo: { hasNextPage: true, endCursor: null } } }), boardAt(SPRINT))).toBeNull();
  });
});

describe('the points field of a GitHub Project', () => {
  const number = (id: number, name: string) => ({ id, name, dataType: 'number', userDefined: true });

  it('is the one named after the points, else the user chooses', async () => {
    const fieldsOf = (columns: object[]) => pointsFields(simulatedGitHub({ columns }).request, boardAt(SPRINT));
    expect(await fieldsOf([number(1, 'Budget'), number(2, 'Story Points')])).toEqual({ fields: [{ id: '2', name: 'Story Points' }], identified: true });
    expect(await fieldsOf([number(1, 'Budget')])).toEqual({ fields: [{ id: '1', name: 'Budget' }], identified: false });
    expect((await fieldsOf([number(1, 'Estimate'), number(2, 'Points')])).identified).toBe(false);
    expect(await fieldsOf([])).toEqual({ fields: [], identified: false });
    expect(await pointsFields(async () => ({ status: 404, body: null }), boardAt(SPRINT))).toEqual({ fields: [], identified: false, refused: true });
  });
});

describe('the tracker of a GitHub address', () => {
  it('is GitHub, and the popup names it', () => {
    expect(trackerOf(SPRINT)?.tracker.name).toBe('GitHub');
    expect(trackerOf(SPRINT)?.tracker.accepts(0.5)).toBe(true);
    expect(trackerName(linkOf(101))).toBe('GitHub');
    expect(named(WORDS.fr.refused, 'GitHub')).toBe('GitHub n’a pas donné les tickets. Connectez-vous à GitHub, puis cliquez de nouveau.');
  });

  it('reaches the items of a project, and no other address of GitHub', () => {
    for (const path of ['/users/ann/projects/beta/1/refresh', '/memexes/1/paginated_items?q=x', '/memexes/1/items']) expect(path).toMatch(GITHUB_API);
    for (const path of ['/settings/tokens', '/memexes/1/settings/collaborators', '/memexes/1/items/archive', '/orgs/acme/projects/beta/1', 'https://github.com/memexes/1/items']) {
      expect(path).not.toMatch(GITHUB_API);
    }
  });
});
