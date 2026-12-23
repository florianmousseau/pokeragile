/**
 * What the extension asks a GitHub Project, and nothing else: the open items
 * of the view on screen, its number fields, and one write per item. These are
 * the addresses the Project page itself calls; they go through `request`,
 * which the popup runs inside the GitHub tab with the session already open
 * there.
 *
 * @import { Answer, Request, Ticket, Field } from './jira.js'
 * @typedef {{ key: string, url: string, points: number }} Estimate
 * @typedef {{ key: string, status: number, points?: number }} Written
 * @typedef {{ origin: string, id: string, view: number | null, filter: string | null }} Board
 * @typedef {{ id: number, columns: Record<string, unknown>[], views: Record<string, unknown>[] }} Project
 */

const SITE = 'https://github.com';

/** The only addresses asked of GitHub: a project, its items, one item to write. */
export const GITHUB_API = /^\/(?:(?:orgs|users)\/[\w-]+\/projects\/beta\/\d+\/refresh|memexes\/\d+\/(?:paginated_items\?.*|items))$/;

/** As many stories as a room holds. */
const MAX_TICKETS = 100;

/** The longest ticket key a room keeps. */
const MAX_KEY = 40;

/** What follows the address of a project in the address of one of its items. */
const ITEM = '?pane=issue&itemId=';

/**
 * The project view an address shows, or null when it is not one. `origin` is
 * the project, which the address of every item starts with; `filter` is the
 * one typed over the view and not saved.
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
  if (url.origin !== SITE) return null;
  const path = /^\/(orgs|users)\/([\w-]+)\/projects\/(\d+)(?:\/views\/(\d+))?\/?$/.exec(url.pathname);
  if (!path) return null;
  const origin = `${SITE}/${path[1]}/${path[2].toLowerCase()}/projects/${path[3]}`;
  return { origin, id: path[3], view: path[4] ? Number(path[4]) : null, filter: url.searchParams.get('filterQuery') };
}

/** The address of a view without its query. @param {string} address */
export function boardAddressOf(address) {
  const url = new URL(address);
  return `${url.origin}${url.pathname}`;
}

/** @param {unknown} value @returns {Record<string, unknown>} */
const record = (value) => (typeof value === 'object' && value !== null ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {unknown} value @returns {Record<string, unknown>[]} */
const records = (value) => (Array.isArray(value) ? value.map(record) : []);

/**
 * The project on screen: its number inside GitHub, its fields and its views.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<Project | null>} null when GitHub refused the read
 */
async function projectOf(request, { origin }) {
  const { status, body } = await request(`${origin.slice(SITE.length).replace('/projects/', '/projects/beta/')}/refresh`);
  const { memexProject, memexProjectAllColumns: columns, memexViews: views } = record(body);
  const { id } = record(memexProject);
  if (status !== 200 || typeof id !== 'number' || !Array.isArray(columns) || !Array.isArray(views)) return null;
  return { id, columns: records(columns), views: records(views) };
}

/** What a column holds for this item. @param {Record<string, unknown>} item @param {unknown} column */
const valueOf = (item, column) => record(records(item.memexProjectColumnValues).find(({ memexProjectColumnId: id }) => id === column)?.value);

/** The status that says an item is finished, when the project has one. @param {Project} project */
function doneOf({ columns }) {
  const { settings } = record(columns.find(({ id }) => id === 'Status'));
  return records(record(settings).options).find(({ name }) => typeof name === 'string' && /^done$/i.test(name.trim()))?.id;
}

/**
 * The name of an item: "repo#12" as the project shows it, with the owner when
 * it is not the project's. A draft has none: it takes its rank in the room,
 * and its address alone says which item it is.
 * @param {Record<string, unknown>} item
 * @param {string} origin
 * @param {number} rank
 */
function keyOf({ id, contentType, content }, origin, rank) {
  if (contentType === 'DraftIssue') return `draft-${rank}`;
  const [, owner, repo, number] = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/issues\/(\d+)$/.exec(String(record(content).url)) ?? [];
  if (!number) return `item#${id}`;
  const own = origin.split('/')[4] === owner.toLowerCase();
  const key = `${own ? '' : `${owner}/`}${repo}#${number}`;
  return key.length > MAX_KEY ? `item#${id}` : key;
}

/** @param {Record<string, unknown>} item @param {unknown} done the status of a finished item */
function toEstimate(item, done) {
  const open = item.contentType === 'DraftIssue' || (item.contentType === 'Issue' && item.state === 'open');
  return open && typeof item.id === 'number' && (done === undefined || valueOf(item, 'Status').id !== done);
}

/**
 * The open issues and drafts the view shows, a room's worth at most.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<Ticket[] | null>} null when GitHub refused a read
 */
export async function readBoard(request, board) {
  const project = await projectOf(request, board);
  const view = board.view === null ? project?.views[0] : project?.views.find(({ number }) => number === board.view);
  if (!project || !view) return null;
  const filter = (board.filter ?? (typeof view.filter === 'string' ? view.filter : '')).trim();
  // The filter of the view may hold an OR, which would let closed issues through.
  const q = `${filter && `(${filter}) `}is:issue is:open`;
  const done = doneOf(project);
  /** @type {Ticket[]} */
  const tickets = [];
  /** @type {string | null} */
  let after = null;
  while (tickets.length < MAX_TICKETS) {
    const query = new URLSearchParams({ q, first: String(MAX_TICKETS), fieldIds: '["Title","Status"]', ...(after !== null && { after }) });
    const { status, body } = await request(`/memexes/${project.id}/paginated_items?${query}`);
    const { nodes, pageInfo } = record(body);
    // An answer without its list is not an empty view.
    if (status !== 200 || !Array.isArray(nodes)) return null;
    for (const item of records(nodes)) {
      const title = record(valueOf(item, 'Title').title).raw;
      if (typeof title === 'string' && title.trim() && toEstimate(item, done)) {
        tickets.push({ key: keyOf(item, board.origin, tickets.length + 1), url: `${board.origin}${ITEM}${item.id}`, title });
      }
    }
    const { hasNextPage, endCursor } = record(pageInfo);
    if (hasNextPage !== true) break;
    // A next page without its cursor would read the first one again.
    if (typeof endCursor !== 'string' || endCursor === after) return null;
    after = endCursor;
  }
  return tickets.slice(0, MAX_TICKETS);
}

/** The names a team gives the points: "Estimate" is the one of GitHub's own templates. */
const POINTS = /^(?:estimate|(?:story.?)?points?(?:.?estimate)?)$/i;

/**
 * The number fields of the project: the one named after the points, or, when
 * that is not exactly one, all of them for the user to choose.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<{ fields: Field[], identified: boolean, refused?: boolean }>}
 */
export async function pointsFields(request, board) {
  const project = await projectOf(request, board);
  if (!project) return { fields: [], identified: false, refused: true };
  const numbers = project.columns
    .filter(({ dataType, userDefined }) => dataType === 'number' && userDefined === true)
    .map(({ id, name }) => ({ id: String(id), name: String(name) }));
  const named = numbers.filter(({ name }) => POINTS.test(name.trim()));
  return named.length === 1 ? { fields: named, identified: true } : { fields: numbers, identified: false };
}

/** A number field of GitHub holds any card that is a number. @param {number} _points */
export const accepts = (_points) => true;

/**
 * Write the points of each item, one request per item, and nothing else: the
 * body names that field alone. `points` is the value GitHub gives back.
 * @param {Request} request
 * @param {Field} field
 * @param {Estimate[]} estimates
 * @param {Board} board
 * @returns {Promise<Written[]>}
 */
export async function writePoints(request, field, estimates, board) {
  const project = await projectOf(request, board);
  if (!project) return estimates.map(({ key }) => ({ key, status: 403 }));
  const column = Number(field.id);
  /** @type {Written[]} */
  const written = [];
  for (const { key, url, points } of estimates) {
    const item = Number(url.slice(`${board.origin}${ITEM}`.length));
    const body = JSON.stringify({ memexProjectItemId: item, memexProjectColumnValues: [{ memexProjectColumnId: column, value: points }] });
    const answer = await request(`/memexes/${project.id}/items`, { method: 'PUT', body });
    const { value } = valueOf(record(record(answer.body).memexProjectItem), column);
    if (answer.status === 200 && typeof value === 'number') written.push({ key, status: 204, points: value });
    else written.push({ key, status: answer.status === 200 ? 400 : answer.status });
  }
  return written;
}
