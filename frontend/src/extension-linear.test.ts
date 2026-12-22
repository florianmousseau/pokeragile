import { describe, expect, it } from 'vitest';
import type { Answer, Request } from '../../extension/src/jira.js';
import { accepts, boardAddressOf, boardOf, LINEAR_API, pointsFields, readBoard, writePoints } from '../../extension/src/linear.js';
import { keptEstimates, newRoomId, pendingOf, roomAddress, storedWithout } from '../../extension/src/room.js';
import { trackerName, trackerOf } from '../../extension/src/trackers.js';
import { WORDS, named } from '../../extension/src/words.js';
import { mergeHistory } from '#lib/history.ts';
import { ticketsOf } from '#lib/import-tickets.ts';

const ORIGIN = 'https://linear.app/acme';
const CYCLE = `${ORIGIN}/team/ENG/cycle/12`;
const ISSUES = [['ENG-12', 'Refund by card'], ['ENG-13', 'Refund by transfer'], ['ENG-14', 'Receipt « PDF »']];
const FIBONACCI = [1, 2, 3, 5, 8];

type Sent = { query: string; variables: Record<string, unknown> };

const refusal = (message: string) => ({ errors: [{ message }] });

/** Linear as its public schema describes it: a scale per team, and an estimate moved to its nearest value. */
function simulatedLinear(options: { workspace?: string; estimation?: string; refuse?: string; issues?: string[][] } = {}) {
  const calls: Sent[] = [];
  const estimates = new Map<unknown, number>();
  const all = (options.issues ?? ISSUES).map(([identifier, title]) => ({ identifier, title }));
  const found = (data: object): Answer => ({ status: 200, body: { data: { organization: { urlKey: options.workspace ?? 'acme' }, ...data } } });
  const nearest = (n: number) => FIBONACCI.reduce((best, value) => (Math.abs(value - n) < Math.abs(best - n) ? value : best));
  const request: Request = async (path, init) => {
    expect(path).toBe(LINEAR_API);
    expect(init?.method).toBe('POST');
    const sent: Sent = JSON.parse(init?.body ?? '');
    calls.push(sent);
    const { variables } = sent;
    if (sent.query.startsWith('query PokerAgileIssues')) {
      const from = Number(variables.after ?? 0);
      const to = from + Number(variables.first);
      return found({ issues: { nodes: all.slice(from, to), pageInfo: { hasNextPage: to < all.length, endCursor: String(to) } } });
    }
    if (sent.query.startsWith('query PokerAgileTeam')) return found({ teams: { nodes: [{ issueEstimationType: options.estimation ?? 'fibonacci' }] } });
    if (variables.id === options.refuse) return { status: 200, body: { data: null, ...refusal('Forbidden') } };
    const estimate = nearest(Number(variables.estimate));
    estimates.set(variables.id, estimate);
    return found({ issueUpdate: { success: true, issue: { estimate } } });
  };
  const writes = () => calls.filter(({ query }) => query.startsWith('mutation'));
  return { request, calls, estimates, writes };
}

function boardAt(address: string) {
  const board = boardOf(address);
  if (!board) throw new Error(`not read: ${address}`);
  return board;
}

describe('a Linear cycle goes to a room and its estimates come back', () => {
  it('opens a room with the issues, each with its key and link, and writes after confirmation', async () => {
    const linear = simulatedLinear();
    const board = boardAt(CYCLE);
    const tickets = await readBoard(linear.request, board);
    const stories = ticketsOf(new URL(roomAddress(newRoomId(), tickets ?? [])).hash);
    expect(stories).toEqual(ISSUES.map(([key, title]) => ({ key, url: `${ORIGIN}/issue/${key}`, title })));

    const cards = ['5', '13', '?'];
    const stored = JSON.stringify(mergeHistory([], stories.map((story, i) => ({ ...story, estimate: cards[i] }))));
    const kept = keptEstimates(pendingOf(stored, ISSUES.map(([key]) => key)), board.origin);
    expect(kept.map(({ key, points }) => [key, points])).toEqual([['ENG-12', 5], ['ENG-13', 13], ['ENG-14', null]]);

    const { fields: [field], identified } = await pointsFields(linear.request, board);
    expect(identified).toBe(true);
    expect(linear.writes()).toEqual([]);

    const estimates = kept.flatMap(({ key, points }) => (points === null ? [] : [{ key, points }]));
    // The team's scale stops at 8: what Linear kept is reported, not what was asked.
    expect(await writePoints(linear.request, field, estimates, board)).toEqual([
      { key: 'ENG-12', status: 204, points: 5 }, { key: 'ENG-13', status: 204, points: 8 },
    ]);
    expect(linear.writes().map(({ variables }) => variables)).toEqual([{ id: 'ENG-12', estimate: 5 }, { id: 'ENG-13', estimate: 13 }]);
    // The mutation names the estimate alone.
    for (const { query } of linear.writes()) expect(query).toContain('input: { estimate: $estimate })');
    expect(storedWithout(stored, board.origin)).toBeNull();
  });

  it('says which issue Linear refused, even under a 200, and still writes the others', async () => {
    const linear = simulatedLinear({ refuse: 'ENG-12' });
    const field = { id: 'estimate', name: 'Estimate' };
    expect(await writePoints(linear.request, field, [{ key: 'ENG-12', points: 5 }, { key: 'ENG-13', points: 3 }], boardAt(CYCLE))).toEqual([
      { key: 'ENG-12', status: 400 }, { key: 'ENG-13', status: 204, points: 3 },
    ]);
    const signedOut: Request = async () => ({ status: 401, body: refusal('Authentication required') });
    expect(await writePoints(signedOut, field, [{ key: 'ENG-12', points: 5 }], boardAt(CYCLE))).toEqual([{ key: 'ENG-12', status: 403 }]);
  });

  it('reads and writes nothing when the session answers for another workspace', async () => {
    const other = simulatedLinear({ workspace: 'beta' });
    const board = boardAt(CYCLE);
    expect(await readBoard(other.request, board)).toBeNull();
    expect((await pointsFields(other.request, board)).refused).toBe(true);
    expect(await writePoints(other.request, { id: 'estimate', name: 'Estimate' }, [{ key: 'ENG-12', points: 5 }], board)).toEqual([{ key: 'ENG-12', status: 403 }]);
    expect(other.writes()).toEqual([]);
    expect(await readBoard(simulatedLinear({ workspace: 'Acme' }).request, board)).toHaveLength(3);
  });
});

describe('the Linear view on screen', () => {
  it('is read from the addresses of a team, and nothing elsewhere', () => {
    expect(boardAt(CYCLE)).toEqual({ origin: ORIGIN, id: 'ENG', view: 'cycle/12' });
    expect(boardAt(`${ORIGIN}/team/eng/backlog?layout=board`)).toEqual({ origin: ORIGIN, id: 'ENG', view: 'backlog' });
    expect(boardAddressOf(`${CYCLE}?filter=me#x`)).toBe(CYCLE);
    for (const address of ['', `${ORIGIN}/issue/ENG-12/refund`, `${ORIGIN}/team/ENG/projects`, 'https://linear.app.example.com/acme/team/ENG/all', 'http://linear.app/acme/team/ENG/all']) {
      expect(boardOf(address), address).toBeNull();
    }
  });

  it.each([
    ['cycle/12', { cycle: { number: { eq: 12 } }, state: { type: { in: ['triage', 'backlog', 'unstarted', 'started'] } } }],
    ['cycle/active', { cycle: { isActive: { eq: true } }, state: { type: { in: ['triage', 'backlog', 'unstarted', 'started'] } } }],
    ['cycle/upcoming', { cycle: { isNext: { eq: true } }, state: { type: { in: ['triage', 'backlog', 'unstarted', 'started'] } } }],
    ['backlog', { state: { type: { eq: 'backlog' } } }],
    ['active', { state: { type: { in: ['unstarted', 'started'] } } }],
    ['all', { state: { type: { in: ['triage', 'backlog', 'unstarted', 'started'] } } }],
  ])('asks for the open issues of %s in that team alone', async (view, shown) => {
    const linear = simulatedLinear();
    await readBoard(linear.request, boardAt(`${ORIGIN}/team/ENG/${view}`));
    expect(linear.calls[0].variables.filter).toEqual({ team: { key: { eq: 'ENG' } }, ...shown });
  });

  it('reads every page up to a hundred', async () => {
    const linear = simulatedLinear({ issues: Array.from({ length: 120 }, (_, n) => [`ENG-${n + 1}`, `Story ${n + 1}`]) });
    const tickets = await readBoard(linear.request, boardAt(CYCLE));
    expect(tickets).toHaveLength(100);
    expect(linear.calls.map(({ variables }) => variables.after)).toEqual([null, '50']);
  });

  it('fails rather than show an empty or partial view', async () => {
    const board = boardAt(CYCLE);
    const answers: Answer[] = [
      { status: 401, body: refusal('Authentication required') },
      { status: 200, body: { data: { organization: { urlKey: 'acme' }, issues: null }, ...refusal('Partial') } },
      { status: 200, body: null },
      { status: 200, body: { data: { organization: { urlKey: 'acme' }, issues: { nodes: [], pageInfo: { hasNextPage: true, endCursor: null } } } } },
    ];
    for (const answer of answers) expect(await readBoard(async () => answer, board)).toBeNull();
  });
});

describe('the Linear estimate', () => {
  it('has nowhere to go when the team does not estimate, and says when the team could not be read', async () => {
    const board = boardAt(CYCLE);
    expect(await pointsFields(simulatedLinear({ estimation: 'notUsed' }).request, board)).toEqual({ fields: [], identified: false });
    expect(await pointsFields(async () => ({ status: 401, body: null }), board)).toEqual({ fields: [], identified: false, refused: true });
  });

  it('is a whole number up to 64', () => {
    expect([0, 1, 64, 0.5, 65, 100].map(accepts)).toEqual([true, true, true, false, false, false]);
  });
});

describe('the tracker of an address', () => {
  it('is Linear or Jira, and the popup names it', () => {
    expect(trackerOf(CYCLE)?.tracker.name).toBe('Linear');
    const jira = trackerOf('https://acme.atlassian.net/jira/software/c/projects/PAY/boards/84');
    expect(jira?.tracker.name).toBe('Jira');
    expect(jira?.tracker.accepts(0.5)).toBe(true);
    expect(trackerOf('https://example.com')).toBeNull();
    expect(trackerName(`${ORIGIN}/issue/ENG-12`)).toBe('Linear');
    expect(trackerName('https://acme.atlassian.net/browse/PAY-12')).toBe('Jira');
    expect(named(WORDS.en.backToBoard, 'Linear')).toBe('Open the Linear board');
  });

  it('keeps the estimates of the other one once the first is written', () => {
    const stored = JSON.stringify([
      { key: 'ENG-12', url: `${ORIGIN}/issue/ENG-12`, title: 'A', estimate: '3' },
      { key: 'PAY-1', url: 'https://acme.atlassian.net/browse/PAY-1', title: 'B', estimate: '5' },
    ]);
    expect(keptEstimates(storedWithout(stored, ORIGIN), null).map(({ key }) => key)).toEqual(['PAY-1']);
  });
});
