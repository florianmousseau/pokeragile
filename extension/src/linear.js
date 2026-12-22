/**
 * What the extension asks Linear, and nothing else: the issues of the team
 * view on screen, whether the team estimates, and one write per issue. The
 * queries follow the public GraphQL schema; they go through `request`, which
 * the popup runs inside the Linear tab with the session already open there.
 *
 * @import { Answer, Request, Ticket, Field, Estimate } from './jira.js'
 * @typedef {{ key: string, status: number, points?: number }} Written
 * @typedef {{ origin: string, id: string, view: string }} Board
 */

const SITE = 'https://linear.app';

/** The one address the queries go to, from a Linear tab. */
export const LINEAR_API = 'https://client-api.linear.app/graphql';

/** As many stories as a room holds. */
const MAX_TICKETS = 100;
const PAGE = 50;

const OPEN = ['triage', 'backlog', 'unstarted', 'started'];

/** The issues each view of a team lists, among those still open. */
const VIEWS = /** @type {Record<string, object>} */ ({
  all: { state: { type: { in: OPEN } } },
  active: { state: { type: { in: ['unstarted', 'started'] } } },
  backlog: { state: { type: { eq: 'backlog' } } },
  'cycle/active': { state: { type: { in: OPEN } }, cycle: { isActive: { eq: true } } },
  'cycle/upcoming': { state: { type: { in: OPEN } }, cycle: { isNext: { eq: true } } },
});

/**
 * The team view an address shows, or null when it is not one. `origin` is the
 * workspace, which every issue address starts with.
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
  const path = /^\/([\w-]+)\/team\/([A-Za-z0-9]+)\/(all|active|backlog|cycle\/(?:active|upcoming|\d+))\/?$/.exec(url.pathname);
  return path ? { origin: `${SITE}/${path[1]}`, id: path[2].toUpperCase(), view: path[3] } : null;
}

/** The address of a view without its query. @param {string} address */
export function boardAddressOf(address) {
  const url = new URL(address);
  return `${url.origin}${url.pathname}`;
}

/** @param {unknown} value @returns {Record<string, unknown>} */
const record = (value) => (typeof value === 'object' && value !== null ? /** @type {Record<string, unknown>} */ (value) : {});

/**
 * The data of an answer, or null when Linear refused any part of it: GraphQL
 * reports a refusal in `errors`, sometimes under a 200.
 * @param {Answer} answer
 */
function dataOf({ status, body }) {
  const { data, errors } = record(body);
  return status === 200 && errors === undefined && data ? record(data) : null;
}

/**
 * Whether an answer comes from the workspace on screen. Someone signed in to
 * two of them may be answered by the other, where the same key names another issue.
 * @param {Record<string, unknown> | null} data
 * @param {Board} board
 */
function fromWorkspace(data, { origin }) {
  const { urlKey } = record(data?.organization);
  return typeof urlKey === 'string' && origin.toLowerCase() === `${SITE}/${urlKey.toLowerCase()}`;
}

/** @param {Request} request @param {string} query @param {object} variables */
const ask = (request, query, variables) => request(LINEAR_API, { method: 'POST', body: JSON.stringify({ query, variables }) });

const ISSUES = `query PokerAgileIssues($filter: IssueFilter, $first: Int, $after: String) {
  organization { urlKey }
  issues(filter: $filter, first: $first, after: $after) {
    nodes { identifier title }
    pageInfo { hasNextPage endCursor }
  }
}`;

/** @param {Board} board */
function filterOf({ id, view }) {
  const cycle = /^cycle\/(\d+)$/.exec(view);
  const shown = cycle ? { state: { type: { in: OPEN } }, cycle: { number: { eq: Number(cycle[1]) } } } : VIEWS[view];
  return { team: { key: { eq: id } }, ...shown };
}

/**
 * The open issues of the view, a room's worth at most.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<Ticket[] | null>} null when Linear refused a read
 */
export async function readBoard(request, board) {
  /** @type {Ticket[]} */
  const tickets = [];
  /** @type {unknown} */
  let after = null;
  while (tickets.length < MAX_TICKETS) {
    const data = dataOf(await ask(request, ISSUES, { filter: filterOf(board), first: PAGE, after }));
    if (!fromWorkspace(data, board)) return null;
    const { nodes, pageInfo } = record(data?.issues);
    // An answer without its list is not an empty view.
    if (!Array.isArray(nodes)) return null;
    for (const node of nodes) {
      const { identifier: key, title } = record(node);
      if (typeof key === 'string' && typeof title === 'string' && title.trim()) tickets.push({ key, url: `${board.origin}/issue/${key}`, title });
    }
    const { hasNextPage, endCursor } = record(pageInfo);
    if (hasNextPage !== true) break;
    // A next page without its cursor would read the first one again.
    if (typeof endCursor !== 'string' || endCursor === after) return null;
    after = endCursor;
  }
  return tickets.slice(0, MAX_TICKETS);
}

const TEAM = `query PokerAgileTeam($key: String!) {
  organization { urlKey }
  teams(filter: { key: { eq: $key } }, first: 1) { nodes { issueEstimationType } }
}`;

/**
 * Linear has one estimate per issue, which each team turns on or off.
 * @param {Request} request
 * @param {Board} board
 * @returns {Promise<{ fields: Field[], identified: boolean, refused?: boolean }>} no field when the team does not estimate, `refused` when it could not be read
 */
export async function pointsFields(request, board) {
  const data = dataOf(await ask(request, TEAM, { key: board.id }));
  if (!fromWorkspace(data, board)) return { fields: [], identified: false, refused: true };
  const { nodes } = record(data?.teams);
  const type = record(Array.isArray(nodes) ? nodes[0] : null).issueEstimationType;
  if (typeof type !== 'string') return { fields: [], identified: false, refused: true };
  const estimates = type !== 'notUsed';
  return { fields: estimates ? [{ id: 'estimate', name: 'Estimate' }] : [], identified: estimates };
}

/** Linear holds whole estimates from 0 to 64. @param {number} points */
export const accepts = (points) => Number.isInteger(points) && points >= 0 && points <= 64;

const WRITE = `mutation PokerAgileEstimate($id: String!, $estimate: Int!) {
  issueUpdate(id: $id, input: { estimate: $estimate }) { success issue { estimate } }
}`;

/**
 * Write the estimate of each issue, one request per issue, and nothing else.
 * Linear moves an estimate to the nearest value of the team's scale: `points`
 * is the one it kept.
 * @param {Request} request
 * @param {Field} _field
 * @param {Estimate[]} estimates
 * @param {Board} board its workspace is checked again before the first write
 * @returns {Promise<Written[]>}
 */
export async function writePoints(request, _field, estimates, board) {
  const { refused } = await pointsFields(request, board);
  if (refused) return estimates.map(({ key }) => ({ key, status: 403 }));
  /** @type {Written[]} */
  const written = [];
  for (const { key, points } of estimates) {
    const answer = await ask(request, WRITE, { id: key, estimate: points });
    const { success, issue } = record(dataOf(answer)?.issueUpdate);
    const { estimate } = record(issue);
    if (success === true && typeof estimate === 'number') written.push({ key, status: 204, points: estimate });
    else written.push({ key, status: answer.status === 200 ? 400 : answer.status });
  }
  return written;
}
