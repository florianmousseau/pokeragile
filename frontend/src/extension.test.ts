import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { boardAddressOf, boardOf, pointsFields, readBoard, writePoints, type Answer, type Request } from '../../extension/src/jira.js';
import { historyKey as extensionHistoryKey, keptEstimates, newRoomId, pointsOf, roomAddress, roomOf, pendingOf, storedWithout } from '../../extension/src/room.js';
import { WORDS, counted, wordsOf } from '../../extension/src/words.js';
import { mergeHistory } from '#lib/history.ts';
import { clearImported, importFromFragment } from '#lib/import-tickets.ts';
import { historyKey } from '#lib/seat.ts';
import type { Story } from '#lib/useRoom.svelte.ts';

const extension = new URL('../../extension/', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, extension), 'utf8');
/** An example answer of the official Jira Cloud specification, as published. */
const documented = (name: string) => JSON.parse(read(`test/jira-doc/${name}.json`));

const ORIGIN = 'https://acme.atlassian.net';
const SPRINT = [['PAY-12', 'Refund by card'], ['PAY-13', 'Refund by transfer'], ['PAY-14', 'Receipt « PDF » : é, ü']];

/** The documented issue, under another key and summary. */
function issue([key, summary]: string[]) {
  const example = documented('board-backlog').issues[0];
  return { ...example, key, fields: { ...example.fields, summary } };
}

type Call = { method: string; path: string; body?: unknown };

/**
 * A Jira Cloud site that answers the routes the extension uses with the
 * examples of its documentation, and records every call it receives.
 */
function simulatedJira(options: { sprints?: boolean; estimation?: boolean; fields?: unknown[]; refuse?: string } = {}) {
  const calls: Call[] = [];
  const points = new Map<string, unknown>();
  const found = (body: unknown): Answer => ({ status: 200, body });
  const search = () => found({ ...documented('board-backlog'), issues: SPRINT.map(issue), total: SPRINT.length });
  const active = { ...documented('board-sprints').values[0], id: 37, state: 'active' };
  const routes: [RegExp, (key: string, body: Record<string, Record<string, unknown>>) => Answer][] = [
    [/^GET \/rest\/agile\/1\.0\/board\/84\/sprint\?state=active$/, () => options.sprints === false
      ? { status: 400, body: { errorMessages: ['The board does not support sprints'], errors: {} } }
      : found({ ...documented('board-sprints'), values: [active] })],
    [/^GET \/rest\/agile\/1\.0\/(?:sprint\/37\/issue|board\/84\/backlog|board\/84\/issue)\?fields=summary&maxResults=100&jql=/, search],
    [/^GET \/rest\/agile\/1\.0\/board\/84\/configuration$/, () => {
      const { estimation, ...rest } = documented('board-configuration');
      return found(options.estimation === false ? rest : { ...rest, estimation });
    }],
    [/^GET \/rest\/api\/3\/field$/, () => found([...documented('fields'), ...(options.fields ?? [])])],
    [/^PUT \/rest\/api\/3\/issue\/([A-Z]+-\d+)$/, (key, body) => {
      if (key === options.refuse) return { status: 400, body: { errorMessages: [], errors: { customfield_10002: 'Field cannot be set.' } } };
      for (const [field, value] of Object.entries(body.fields)) points.set(`${key} ${field}`, value);
      return { status: 204, body: null };
    }],
  ];
  const request: Request = async (path, init) => {
    const method = init?.method ?? 'GET';
    const body = init ? JSON.parse(init.body) : undefined;
    calls.push({ method, path, ...(body && { body }) });
    for (const [route, answer] of routes) {
      const match = route.exec(`${method} ${path}`);
      if (match) return answer(match[1], body);
    }
    return { status: 404, body: { errorMessages: ['Not found'], errors: {} } };
  };
  return { request, calls, points };
}

const numberField = (id: string, name: string) => ({ id, key: id, name, custom: true, schema: { type: 'number', custom: 'com.atlassian.jira.plugin.system.customfieldtypes:float' } });

/** What the room server does with the frames of an import: one ticket per line. */
function roomReceives(address: string): { stories: Story[]; left: string } {
  const url = new URL(address);
  const stories: Story[] = [];
  let left = address;
  const send = (type: string, payload: string) => {
    expect(type).toBe('importStories');
    stories.push(...payload.split('\n').map((ticket) => JSON.parse(ticket)));
    return true;
  };
  const history = { state: null, replaceState: (_: unknown, __: string, to?: string | URL | null) => { left = `${url.origin}${to}`; } };
  importFromFragment(url, send);
  clearImported(url, history, stories);
  return { stories, left };
}

describe('the sprint goes to a room and its points come back', () => {
  const board = boardOf(`${ORIGIN}/jira/software/c/projects/PAY/boards/84`);

  it('opens a room with the stories of the sprint, each with its key and link, and writes the points after confirmation', async () => {
    const jira = simulatedJira();
    if (!board) throw new Error('the board address was not read');

    const tickets = await readBoard(jira.request, board);
    const roomId = newRoomId();
    const address = roomAddress(roomId, tickets ?? []);
    expect(roomOf(address)).toBe(roomId);

    const room = roomReceives(address);
    expect(room.stories).toEqual(SPRINT.map(([key, title]) => ({ key, url: `${ORIGIN}/browse/${key}`, title })));
    expect(room.left).toBe(`https://pokeragile.com/${roomId}`);

    // The team estimates; the room page keeps the list the way it does in a browser.
    const cards = ['5', '½', '?'];
    const estimated = room.stories.map((story, i) => ({ ...story, estimate: cards[i] }));
    const stored = JSON.stringify(mergeHistory([], [...estimated, { title: 'Typed by hand', estimate: '3' }]));

    const kept = keptEstimates(stored, board.origin);
    expect(kept.map(({ key, estimate, points }) => [key, estimate, points])).toEqual([['PAY-12', '5', 5], ['PAY-13', '½', 0.5], ['PAY-14', '?', null]]);
    const { fields: [field], identified } = await pointsFields(jira.request, board);
    expect(field).toEqual({ id: 'customfield_10002', name: 'Story Points' });
    expect(identified).toBe(true);

    // Until the confirmation, Jira has only been read.
    expect(jira.calls.every(({ method }) => method === 'GET')).toBe(true);
    expect(jira.points.size).toBe(0);

    const estimates = kept.flatMap(({ key, points }) => (points === null ? [] : [{ key, points }]));
    const written = await writePoints(jira.request, field, estimates);
    expect(written).toEqual([{ key: 'PAY-12', status: 204 }, { key: 'PAY-13', status: 204 }]);
    expect([...jira.points]).toEqual([['PAY-12 customfield_10002', 5], ['PAY-13 customfield_10002', 0.5]]);
    // Nothing else is written: each body names the points field alone.
    expect(jira.calls.filter(({ method }) => method === 'PUT').map(({ body }) => body)).toEqual([
      { fields: { customfield_10002: 5 } }, { fields: { customfield_10002: 0.5 } },
    ]);
  });

  it('says which ticket Jira refused, and still writes the others', async () => {
    const jira = simulatedJira({ refuse: 'PAY-12' });
    const written = await writePoints(jira.request, { id: 'customfield_10002', name: 'Story Points' }, [{ key: 'PAY-12', points: 5 }, { key: 'PAY-13', points: 8 }]);
    expect(written).toEqual([{ key: 'PAY-12', status: 400 }, { key: 'PAY-13', status: 204 }]);
  });
});

describe('the board on screen', () => {
  it('is read from the addresses Jira gives a board', () => {
    expect(boardOf(`${ORIGIN}/jira/software/c/projects/PAY/boards/84`)).toEqual({ origin: ORIGIN, id: '84', backlog: false });
    expect(boardOf(`${ORIGIN}/jira/software/projects/PAY/boards/84/backlog?epics=visible`)).toEqual({ origin: ORIGIN, id: '84', backlog: true });
    expect(boardOf(`${ORIGIN}/secure/RapidBoard.jspa?rapidView=84&view=planning.nodetail`)).toEqual({ origin: ORIGIN, id: '84', backlog: true });
    expect(boardOf(`${ORIGIN}/secure/RapidBoard.jspa?rapidView=84`)).toEqual({ origin: ORIGIN, id: '84', backlog: false });
  });

  it('is nothing elsewhere', () => {
    for (const address of ['', 'about:blank', `${ORIGIN}/browse/PAY-12`, 'http://acme.atlassian.net/jira/software/c/projects/PAY/boards/84', `${ORIGIN}/secure/RapidBoard.jspa?rapidView=x`]) {
      expect(boardOf(address)).toBeNull();
    }
  });

  it('gives its backlog on the backlog, and its own tickets when it has no sprint', async () => {
    const backlog = simulatedJira();
    await readBoard(backlog.request, { origin: ORIGIN, id: '84', backlog: true });
    expect(backlog.calls.map(({ path }) => path.split('?')[0])).toEqual(['/rest/agile/1.0/board/84/backlog']);

    const kanban = simulatedJira({ sprints: false });
    const tickets = await readBoard(kanban.request, { origin: ORIGIN, id: '84', backlog: false });
    expect(tickets).toHaveLength(3);
    expect(kanban.calls.at(-1)?.path.split('?')[0]).toBe('/rest/agile/1.0/board/84/issue');
  });

  it('asks for stories still to estimate, a hundred at most', async () => {
    const jira = simulatedJira();
    await readBoard(jira.request, { origin: ORIGIN, id: '84', backlog: true });
    const query = new URL(jira.calls[0].path, ORIGIN).searchParams;
    expect(query.get('jql')).toBe('issuetype not in subTaskIssueTypes() AND statusCategory != Done');
    expect(query.get('fields')).toBe('summary');
  });

  it('reads every page when Jira caps one at fifty, up to a hundred', async () => {
    const all = Array.from({ length: 120 }, (_, n) => issue([`PAY-${n + 1}`, `Story ${n + 1}`]));
    const starts: number[] = [];
    const paged: Request = async (path) => {
      const startAt = Number(new URL(path, ORIGIN).searchParams.get('startAt'));
      starts.push(startAt);
      return { status: 200, body: { startAt, maxResults: 50, total: all.length, issues: all.slice(startAt, startAt + 50) } };
    };
    const tickets = await readBoard(paged, { origin: ORIGIN, id: '84', backlog: true });
    expect(tickets).toHaveLength(100);
    expect(tickets?.at(-1)?.key).toBe('PAY-100');
    expect(starts).toEqual([0, 50]);
  });

  it('fails rather than widen the import when the sprints or the tickets cannot be read (Codex audit of 2026-12-20)', async () => {
    const jira = simulatedJira();
    const down: Request = async (path, init) => (path.includes('/sprint?') ? { status: 503, body: null } : jira.request(path, init));
    expect(await readBoard(down, { origin: ORIGIN, id: '84', backlog: false })).toBeNull();
    expect(jira.calls).toHaveLength(0);
    const garbled: Request = async () => ({ status: 200, body: { unexpected: true } });
    expect(await readBoard(garbled, { origin: ORIGIN, id: '84', backlog: true })).toBeNull();
    expect(await readBoard(garbled, { origin: ORIGIN, id: '84', backlog: false })).toBeNull();
    // Codex review of PR 550: an active sprint without an id is not a board without sprints.
    const nameless: Request = async (path, init) => (path.includes('/sprint?') ? { status: 200, body: { values: [{}] } } : jira.request(path, init));
    expect(await readBoard(nameless, { origin: ORIGIN, id: '84', backlog: false })).toBeNull();
  });

  it('takes every active sprint, in either order, never the first alone (Codex audit of 2026-12-21)', async () => {
    const parallel = (ids: number[]): Request => async (path) => {
      if (path.includes('/sprint?')) return { status: 200, body: { values: ids.map((id) => ({ id, state: 'active' })) } };
      const sprint = /\/sprint\/(\d+)\/issue/.exec(path)?.[1];
      return { status: 200, body: { startAt: 0, total: 1, issues: [issue([`PAY-${sprint}`, `Story of ${sprint}`])] } };
    };
    const board = { origin: ORIGIN, id: '84', backlog: false };
    expect((await readBoard(parallel([37, 38]), board))?.map(({ key }) => key)).toEqual(['PAY-37', 'PAY-38']);
    expect((await readBoard(parallel([38, 37]), board))?.map(({ key }) => key)).toEqual(['PAY-38', 'PAY-37']);
  });

  it('says so when Jira refuses the read', async () => {
    const signedOut: Request = async () => ({ status: 401, body: null });
    expect(await readBoard(signedOut, { origin: ORIGIN, id: '84', backlog: true })).toBeNull();
    expect(await readBoard(signedOut, { origin: ORIGIN, id: '84', backlog: false })).toBeNull();
  });
});

describe('the points field', () => {
  const board = { origin: ORIGIN, id: '84', backlog: false };

  it('is the one field named after story points when the board names none', async () => {
    const jira = simulatedJira({ estimation: false, fields: [numberField('customfield_10016', 'Story point estimate'), numberField('customfield_10020', 'Rank weight')] });
    expect(await pointsFields(jira.request, board)).toEqual({ fields: [{ id: 'customfield_10016', name: 'Story point estimate' }], identified: true });
  });

  it('is left to choose among the number fields when two are named after story points, or none', async () => {
    const two = simulatedJira({ estimation: false, fields: [numberField('customfield_10016', 'Story point estimate'), numberField('customfield_10002', 'Story Points')] });
    const both = await pointsFields(two.request, board);
    expect(both.fields.map(({ id }) => id)).toEqual(['customfield_10016', 'customfield_10002']);
    expect(both.identified).toBe(false);
    // Codex audit of 2026-12-20: a lone number field is not the points field; the user names it.
    const none = simulatedJira({ estimation: false, fields: [numberField('customfield_10020', 'Effort')] });
    expect(await pointsFields(none.request, board)).toEqual({ fields: [{ id: 'customfield_10020', name: 'Effort' }], identified: false });
    expect((await pointsFields(simulatedJira({ estimation: false }).request, board)).fields).toEqual([]);
    // Codex review of PR 550: a field that only starts with the words is another field.
    const kept = simulatedJira({ estimation: false, fields: [numberField('customfield_10030', 'Story Points historiques')] });
    expect((await pointsFields(kept.request, board)).identified).toBe(false);
  });
});

describe('what the room hands back', () => {
  it('is read where the room page writes it', () => {
    expect(extensionHistoryKey('a1b2c3d4')).toBe(historyKey('a1b2c3d4'));
  });

  it('leaves out a story of another tracker, without a key or without an estimate', () => {
    const stored = JSON.stringify([
      { key: 'PAY-12', url: `${ORIGIN}/browse/PAY-12`, title: 'a', estimate: '8' },
      { key: 'OPS-1', url: 'https://other.atlassian.net/browse/OPS-1', title: 'b', estimate: '3' },
      { key: 'PAY-99', url: `${ORIGIN}/browse/PAY-12`, title: 'c', estimate: '3' },
      { title: 'd', estimate: '2' },
      { key: 'PAY-15', url: `${ORIGIN}/browse/PAY-15`, title: 'e' },
      null,
    ]);
    expect(keptEstimates(stored, ORIGIN).map(({ key }) => key)).toEqual(['PAY-12']);
    expect(keptEstimates(stored, null).map(({ key }) => key)).toEqual(['PAY-12', 'OPS-1']);
    expect(keptEstimates('not json', ORIGIN)).toEqual([]);
    expect(keptEstimates(null, ORIGIN)).toEqual([]);
  });

  it('counts a card as points only when it is a number', () => {
    expect(['0', '13', '0.5', '1,5', '½', '?', 'XL', '☕', '', '1e3', '-1'].map(pointsOf)).toEqual([0, 13, 0.5, 1.5, 0.5, null, null, null, null, null, null]);
  });

  it('only knows a room of PokerAgile', () => {
    expect(roomOf('https://pokeragile.com/a1b2c3d4?cards=1,2,3')).toBe('a1b2c3d4');
    expect(roomOf('https://pokeragile.com/fr/planning-poker')).toBeNull();
    expect(roomOf('https://example.com/a1b2c3d4')).toBeNull();
    expect(roomOf('')).toBeNull();
  });

  it('draws a room address as the server does', () => {
    expect(newRoomId((bytes) => bytes.fill(10))).toBe('0a0a0a0a');
    expect(newRoomId()).toMatch(/^[0-9a-f]{8}$/);
  });
});

describe('the popup words', () => {
  it('say the same things in the five languages', () => {
    expect(Object.keys(WORDS)).toEqual(['en', 'fr', 'es', 'de', 'pt']);
    for (const words of Object.values(WORDS)) {
      expect(Object.keys(words)).toEqual(Object.keys(WORDS.en));
      for (const [name, sentence] of Object.entries(words)) expect(sentence.includes('{n}'), name).toBe(WORDS.en[name as keyof typeof WORDS.en].includes('{n}'));
    }
    expect(wordsOf('fr-CA')).toBe(WORDS.fr);
    expect(wordsOf('ja')).toBe(WORDS.en);
    expect(counted(WORDS.en.open, 12)).toBe('Open a room with 12 tickets');
  });

  it('never leave a French sign alone at the start of a line', () => {
    for (const sentence of Object.values(WORDS.fr)) expect(sentence).not.toMatch(/ [:;?!»]/);
  });
});

describe('the package', () => {
  const manifest = JSON.parse(read('manifest.json'));
  const files = readdirSync(extension, { recursive: true, encoding: 'utf8' }).filter((file) => /\.(js|html|css|json)$/.test(file) && !file.startsWith('test'));

  it('asks for no site in advance: the click on a tab is the only access', () => {
    expect(manifest.manifest_version).toBe(3);
    expect(manifest.permissions).toEqual(['activeTab', 'scripting', 'storage']);
    for (const key of ['host_permissions', 'optional_host_permissions', 'content_scripts', 'background', 'externally_connectable']) expect(manifest[key], key).toBeUndefined();
  });

  it('loads no remote script and calls no server of its own', () => {
    for (const file of files) {
      // The one header a Project page of GitHub answers to names the old API; nothing here calls it.
      const source = file === 'src/tab.js' ? read(file).replace("'X-Requested-With': 'XMLHttpRequest'", '') : read(file);
      expect(source, file).not.toMatch(/<script(?![^>]*src="popup\.js")|import\s*\(|eval\(|new Function|XMLHttpRequest|WebSocket|sendBeacon/);
      const addresses = source.match(/https?:\/\/[^\s'"`<>)]+/g) ?? [];
      const known = ['https://pokeragile.com', 'https://github.com', 'https://github.com/', 'https://linear.app', 'https://linear.app/', 'https://client-api.linear.app/graphql'];
      expect(addresses.filter((address) => !known.includes(address)), file).toEqual([]);
    }
    // Seen on a GitHub Project on 2026-12-23: without it the popup reads nothing until the page has finished loading.
    expect(read('src/tab.js').match(/executeScript\(\{ \.\.\.inTab\(tabId\)/g)).toHaveLength(2);
    expect(read('src/tab.js')).toContain('injectImmediately: true');
    // The one `fetch` of the package runs in the clicked tab, on that tab's own site or on the API of Linear.
    expect(files.filter((file) => read(file).includes('fetch('))).toEqual(['src/tab.js']);
    expect(read('src/tab.js')).toContain("if (!path.startsWith('/rest/') && !GITHUB_API.test(path) && path !== LINEAR_API) throw");
  });
});

describe('a batch of two trackers', () => {
  it('keeps the estimates of the other tracker once the first is written (Codex audit of 2026-12-21)', () => {
    const other = 'https://beta.atlassian.net';
    const stored = JSON.stringify([
      { key: 'PAY-12', url: `${ORIGIN}/browse/PAY-12`, title: 'A', estimate: '3' },
      { key: 'OPS-1', url: `${other}/browse/OPS-1`, title: 'B', estimate: '5' },
    ]);
    const rest = storedWithout(stored, ORIGIN);
    expect(keptEstimates(rest, other).map(({ key }) => key)).toEqual(['OPS-1']);
    expect(keptEstimates(rest, ORIGIN)).toEqual([]);
    expect(storedWithout(rest, other)).toBeNull();
    expect(storedWithout('not json', ORIGIN)).toBeNull();
  });
});

describe('what the extension keeps of a room (Codex audit of 2026-12-21, angle 4)', () => {
  it('keeps only the tickets it imported, and only their key, link and estimate', () => {
    const stored = JSON.stringify([
      { key: 'PAY-12', url: `${ORIGIN}/browse/PAY-12`, title: 'Refund', estimate: '3', extra: 'x' },
      { key: 'PAY-99', url: `${ORIGIN}/browse/PAY-99`, title: 'Slipped in', estimate: '8' },
      { key: '', url: '', title: 'Typed by hand', estimate: '2' },
    ]);
    expect(JSON.parse(pendingOf(stored, ['PAY-12']))).toEqual([{ key: 'PAY-12', url: `${ORIGIN}/browse/PAY-12`, estimate: '3' }]);
    expect(JSON.parse(pendingOf(stored, null)).map(({ key }: { key: string }) => key)).toEqual(['PAY-12', 'PAY-99']);
    expect(pendingOf('not json', ['PAY-12'])).toBe('[]');
  });

  it('keeps a board address without its query, except what a legacy board is read by', () => {
    expect(boardAddressOf(`${ORIGIN}/jira/software/projects/PAY/boards/84?selectedIssue=PAY-1&assignee=me`)).toBe(`${ORIGIN}/jira/software/projects/PAY/boards/84`);
    expect(boardAddressOf(`${ORIGIN}/secure/RapidBoard.jspa?rapidView=84&view=planning&quickFilter=7`)).toBe(`${ORIGIN}/secure/RapidBoard.jspa?rapidView=84&view=planning`);
  });
});
