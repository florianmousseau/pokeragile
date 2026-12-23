/**
 * What the extension hands to a PokerAgile room and reads back from it. The
 * tickets travel in the address fragment, which no server sees; the estimates
 * are the ones the room page keeps in the browser.
 *
 * @typedef {{ key?: string, url?: string, title: string }} Ticket
 * @typedef {{ key: string, url: string, title: string, estimate: string, points: number | null }} Kept
 */

export const SITE = 'https://pokeragile.com';

/** Where the room page keeps the estimates of a room. */
export const historyKey = (/** @type {string} */ roomId) => `cleanpoker:history:${roomId}`;

/** A room address the server never handed out: eight hex characters, as it draws them. */
export function newRoomId(random = (/** @type {Uint8Array<ArrayBuffer>} */ bytes) => crypto.getRandomValues(bytes)) {
  return Array.from(random(new Uint8Array(4)), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * The address that opens a room with these tickets.
 * @param {string} roomId
 * @param {Ticket[]} tickets
 */
export function roomAddress(roomId, tickets) {
  const bytes = new TextEncoder().encode(JSON.stringify(tickets));
  const base64 = btoa(Array.from(bytes, (byte) => String.fromCodePoint(byte)).join(''));
  return `${SITE}/${roomId}#import=${base64.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')}`;
}

/**
 * The room an address shows, or null when it is not a PokerAgile room.
 * @param {string} address
 */
export function roomOf(address) {
  let url;
  try {
    url = new URL(address);
  } catch {
    return null;
  }
  const id = /^\/([0-9a-z-]{4,40})$/i.exec(url.pathname);
  return url.origin === SITE && id ? id[1] : null;
}

const HALF = '½';

/** What comes before the key in the address of a ticket: Jira, then Linear. */
const TICKET_PATHS = ['/browse/', '/issue/'];

/** The address of an item of a GitHub Project, after that of the project: it names the item, never the key. */
const GITHUB_ITEM = /^(https:\/\/github\.com\/(?:orgs|users)\/[\w-]+\/projects\/\d+)\?pane=issue&itemId=\d+$/;

/** The key a GitHub draft takes in the room. */
const DRAFT = /^draft-\d+$/;

/** What the popup calls a story: its key, or the title of a draft. @param {{ key: string, title: string }} story */
export const nameOf = ({ key, title }) => (DRAFT.test(key) && title ? title : key);

/**
 * Whether an address is the one of this ticket, in this tracker or in any.
 * @param {string} url
 * @param {string} key
 * @param {string | null} origin
 */
function isTicket(url, key, origin) {
  const project = GITHUB_ITEM.exec(url)?.[1];
  if (project) return origin === null || project === origin;
  return TICKET_PATHS.some((path) => (origin === null ? url.endsWith(path + key) : url === origin + path + key));
}

/**
 * The number a card stands for, or null when it is not one (a size, a question mark).
 * @param {string} card
 */
export function pointsOf(card) {
  if (card === HALF) return 0.5;
  return /^\d{1,4}([.,]\d{1,2})?$/.test(card) ? Number(card.replace(',', '.')) : null;
}

/**
 * The estimates the room page kept for the tickets of one tracker. A story
 * typed by hand, or imported from elsewhere, is left out.
 * @param {string | null} stored what the room page wrote under `historyKey`
 * @param {string | null} origin the tracker the tickets come from, null for any
 * @returns {Kept[]}
 */
export function keptEstimates(stored, origin) {
  let parsed;
  try {
    parsed = JSON.parse(stored ?? '[]');
  } catch {
    return [];
  }
  /** @type {Kept[]} */
  const kept = [];
  for (const story of Array.isArray(parsed) ? parsed : []) {
    const { key, url, title, estimate } = story ?? {};
    if (typeof key !== 'string' || typeof estimate !== 'string' || !estimate) continue;
    if (typeof url !== 'string' || !isTicket(url, key, origin)) continue;
    kept.push({ key, url, title: typeof title === 'string' ? title : '', estimate, points: pointsOf(estimate) });
  }
  return kept;
}

/**
 * What the room kept once the estimates of one tracker are written: the
 * stories of every other tracker, or null when none is left.
 * @param {string | null} stored what the room page wrote under `historyKey`
 * @param {string} origin the tracker just written
 * @returns {string | null}
 */
export function storedWithout(stored, origin) {
  let parsed;
  try {
    parsed = JSON.parse(stored ?? '[]');
  } catch {
    return null;
  }
  const others = (Array.isArray(parsed) ? parsed : []).filter(
    (story) => keptEstimates(JSON.stringify([story]), null).length === 1 && keptEstimates(JSON.stringify([story]), origin).length === 0,
  );
  return others.length > 0 ? JSON.stringify(others) : null;
}

/**
 * What the extension keeps of a room until the click on the tracker: the key,
 * link and estimate of each ticket it imported itself, and the title of a
 * GitHub draft, whose key names nothing outside the room. A story
 * another participant added, even a link to the same tracker, is left out.
 * @param {string | null} stored what the room page wrote under `historyKey`
 * @param {string[] | null} imported the keys the extension opened the room with, null for a room opened before it kept them
 * @param {string[] | null} [urls] the addresses it opened the room with: the link of a GitHub item says where to write, and the key does not vouch for it
 * @returns {string}
 */
export function pendingOf(stored, imported, urls = null) {
  let parsed;
  try {
    parsed = JSON.parse(stored ?? '[]');
  } catch {
    return '[]';
  }
  const kept = (Array.isArray(parsed) ? parsed : [])
    .filter((story) => keptEstimates(JSON.stringify([story]), null).length === 1)
    .filter((story) => (imported === null || imported.includes(story.key)) && (urls === null || urls.includes(story.url)))
    .map(({ key, url, title, estimate }) => ({ key, url, estimate, ...(DRAFT.test(key) && { title }) }));
  return JSON.stringify(kept);
}
