/**
 * What the extension asks Jira Cloud, and nothing else: the tickets of the
 * board on screen, the field that holds the points, and one write per ticket.
 * Every call goes through `request`, which the popup runs inside the Jira tab
 * with the session already open there.
 *
 * @typedef {{ status: number, body: unknown }} Answer
 * @typedef {(path: string, init?: { method: string, body: string }) => Promise<Answer>} Request
 * @typedef {{ origin: string, id: string, backlog: boolean }} Board
 * @typedef {{ key: string, url: string, title: string }} Ticket
 * @typedef {{ id: string, name: string }} Field
 * @typedef {{ key: string, points: number }} Estimate
 * @typedef {{ key: string, status: number }} Written
 */

/** As many stories as a room holds. */
const MAX_TICKETS = 100;

/** Stories still to estimate: no sub-task, nothing done. */
const TO_ESTIMATE = 'issuetype not in subTaskIssueTypes() AND statusCategory != Done';

/**
 * The board an address shows, or null when it is not one.
 * @param {string} address
 * @returns {Board | null}
 */
export function boardOf(address) {
  let url;
  try {
    url = new URL(address);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  const path = /\/boards\/(\d+)(\/backlog)?(?:\/|$)/.exec(url.pathname);
  if (path) return { origin: url.origin, id: path[1], backlog: path[2] !== undefined };
  const legacy = url.pathname.endsWith('/RapidBoard.jspa') ? url.searchParams.get('rapidView') : null;
  if (legacy && /^\d+$/.test(legacy)) return { origin: url.origin, id: legacy, backlog: url.searchParams.get('view')?.startsWith('planning') === true };
  return null;
}

/**
 * The address of a board without what the extension does not need: the
 * origin and the path, plus the two parameters a legacy board is read by.
 * @param {string} address
 */
export function boardAddressOf(address) {
  const url = new URL(address);
  const kept = new URLSearchParams();
  for (const name of ['rapidView', 'view']) {
    const value = url.searchParams.get(name);
    if (url.pathname.endsWith('/RapidBoard.jspa') && value) kept.set(name, value);
  }
  const query = kept.toString();
  return `${url.origin}${url.pathname}${query ? `?${query}` : ''}`;
}

/** @param {unknown} value @returns {Record<string, unknown>} */
const record = (value) => (typeof value === 'object' && value !== null ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {unknown} value @returns {unknown[]} */
const list = (value) => (Array.isArray(value) ? value : []);

/**
 * The tickets one page of an answer carries.
 * @param {unknown[]} page
 * @param {string} origin
 * @returns {Ticket[]}
 */
function ticketsOf(page, origin) {
  /** @type {Ticket[]} */
  const tickets = [];
  for (const issue of page) {
    const { key, fields } = record(issue);
    const title = record(fields).summary;
    if (typeof key === 'string' && typeof title === 'string' && title.trim()) {
      tickets.push({ key, url: `${origin}/browse/${key}`, title });
    }
  }
  return tickets;
}

/**
 * Every page of the answer, up to a room's worth: Jira may cap a page below
 * what was asked, and says how many tickets there are in `total`.
 * @param {Request} request
 * @param {string} path
 * @returns {Promise<Ticket[] | null>} null when Jira refused a read
 */
async function issues(request, path, origin = '') {
  /** @type {Ticket[]} */
  const tickets = [];
  let read = 0;
  while (tickets.length < MAX_TICKETS) {
    const query = `?fields=summary&maxResults=${MAX_TICKETS}&jql=${encodeURIComponent(TO_ESTIMATE)}&startAt=${read}`;
    const { status, body } = await request(path + query);
    // An answer without its list is not an empty backlog.
    if (status !== 200 || !Array.isArray(record(body).issues)) return null;
    const page = list(record(body).issues);
    tickets.push(...ticketsOf(page, origin));
    read += page.length;
    const { total } = record(body);
    if (page.length === 0 || typeof total !== 'number' || read >= total) break;
  }
  return tickets.slice(0, MAX_TICKETS);
}

/**
 * The tickets the board shows: its backlog, or its active sprint. A board
 * without sprints (Kanban, which Jira answers with a 400) or without an
 * active one gives its own tickets. Any other failure to read the sprints is
 * a failure: falling back would import the whole board in its place.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<Ticket[] | null>} null when Jira refused the read
 */
export async function readBoard(request, board) {
  const base = `/rest/agile/1.0/board/${board.id}`;
  if (board.backlog) return issues(request, `${base}/backlog`, board.origin);
  const sprints = await request(`${base}/sprint?state=active`);
  const values = record(sprints.body).values;
  if (sprints.status === 200 && !Array.isArray(values)) return null;
  if (sprints.status !== 200 && sprints.status !== 400) return null;
  const active = list(values).map((sprint) => record(sprint).id);
  if (active.some((id) => typeof id !== 'number')) return null;
  if (active.length === 0) return issues(request, `${base}/issue`, board.origin);
  // Parallel sprints: the room takes every active one, never the first alone.
  /** @type {Ticket[]} */
  const tickets = [];
  for (const id of active) {
    const read = await issues(request, `/rest/agile/1.0/sprint/${id}/issue`, board.origin);
    if (read === null) return null;
    tickets.push(...read);
  }
  return tickets.slice(0, MAX_TICKETS);
}

/** The names Jira gives the points field: "Story Points", "Story point estimate", nothing longer. */
const STORY_POINTS = /^story.?points?(?:.?estimate)?$/i;

/** @param {unknown} value @returns {Field | null} */
function numberField(value) {
  const { id, name, custom, schema } = record(value);
  if (custom !== true || record(schema).type !== 'number') return null;
  return typeof id === 'string' && typeof name === 'string' ? { id, name } : null;
}

/**
 * The fields that may hold the points. The board says which one it estimates
 * with; when it does not, the number fields named after story points; when
 * that is not exactly one, every number field, for the user to choose.
 * `identified` is false in that last case: no field may then be written
 * before the user names one, since a number field picked by default can hold
 * anything else.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<{ fields: Field[], identified: boolean }>}
 */
export async function pointsFields(request, board) {
  const configuration = await request(`/rest/agile/1.0/board/${board.id}/configuration`);
  const estimation = record(record(configuration.body).estimation);
  const { fieldId, displayName } = record(estimation.field);
  if (configuration.status === 200 && estimation.type === 'field' && typeof fieldId === 'string') {
    return { fields: [{ id: fieldId, name: typeof displayName === 'string' ? displayName : fieldId }], identified: true };
  }
  const all = await request('/rest/api/3/field');
  const numbers = list(all.body).map(numberField).filter((field) => field !== null);
  const named = numbers.filter((field) => STORY_POINTS.test(field.name.trim()));
  return named.length === 1 ? { fields: named, identified: true } : { fields: numbers, identified: false };
}

/**
 * Write the points of each ticket, one request per ticket, and nothing else:
 * the body names the points field alone. Jira answers 204 to a write it took.
 * @param {Request} request
 * @param {Field} field
 * @param {Estimate[]} estimates
 * @returns {Promise<Written[]>}
 */
export async function writePoints(request, field, estimates) {
  /** @type {Written[]} */
  const written = [];
  for (const { key, points } of estimates) {
    const body = JSON.stringify({ fields: { [field.id]: points } });
    const { status } = await request(`/rest/api/3/issue/${encodeURIComponent(key)}`, { method: 'PUT', body });
    written.push({ key, status });
  }
  return written;
}
