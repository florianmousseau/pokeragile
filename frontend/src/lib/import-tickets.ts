import { chunkLines, jsonLength } from '#lib/export.ts';

/** A story as a tracker extension hands it over: the title, and the ticket it comes from. */
export type Ticket = { key?: string; url?: string; title: string };

/** The fragment a tracker extension opens a room with: `#import=` then base64url of a JSON list of tickets. */
export const IMPORT_PREFIX = '#import=';

/** As many stories as a room holds. */
const MAX_TICKETS = 100;

/** Under the burst the server allows one connection. */
const MAX_FRAMES = 30;

function decode(base64url: string): unknown {
  const base64 = base64url.replaceAll('-', '+').replaceAll('_', '/');
  const bytes = Uint8Array.from(atob(base64), (c) => c.codePointAt(0) ?? 0);
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

function ticketOf(value: unknown): Ticket | null {
  if (typeof value !== 'object' || value === null) return null;
  const { key, url, title } = value as Record<string, unknown>;
  if (typeof title !== 'string' || !title.trim()) return null;
  return {
    ...(typeof key === 'string' && key && { key }),
    ...(typeof url === 'string' && url.startsWith('https://') && { url }),
    title,
  };
}

/** The tickets a fragment carries; none when it is not an import or cannot be read. */
export function ticketsOf(hash: string): Ticket[] {
  if (!hash.startsWith(IMPORT_PREFIX)) return [];
  try {
    const list = decode(hash.slice(IMPORT_PREFIX.length));
    if (!Array.isArray(list)) return [];
    return list.map(ticketOf).filter((t): t is Ticket => t !== null).slice(0, MAX_TICKETS);
  } catch {
    return [];
  }
}

/** The fragment that carries these tickets: what an extension appends to a room address. */
export function fragmentOf(tickets: Ticket[]): string {
  const bytes = new TextEncoder().encode(JSON.stringify(tickets));
  const base64 = btoa(Array.from(bytes, (b) => String.fromCodePoint(b)).join(''));
  return IMPORT_PREFIX + base64.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

/**
 * Send the tickets of the address fragment to the room. The fragment stays in
 * the address until the room shows them (`clearImported`): queued on a socket
 * that drops, or refused by the server, they are sent again at the next
 * arrival rather than lost with the address. The server keeps one story per
 * ticket key, so a second send adds nothing.
 */
export function importFromFragment(
  location: Pick<Location, 'hash'>,
  send: (type: string, payload: string) => boolean,
): number {
  const { tickets, frames } = sendable(location.hash);
  return frames.every((frame) => send('importStories', frame)) ? tickets.length : 0;
}

/**
 * The frames of the fragment, and the tickets they carry: past the frames one
 * connection may send, a ticket is neither announced as sent nor awaited.
 */
function sendable(hash: string): { tickets: Ticket[]; frames: string[] } {
  const all = ticketsOf(hash);
  // A frame holds 4 KB once serialized: one ticket per line, in frames of whole lines.
  const frames = chunkLines(all.map((t) => JSON.stringify(t)).join('\n'), 3000, jsonLength).slice(0, MAX_FRAMES);
  const lines = frames.reduce((count, frame) => count + frame.split('\n').length, 0);
  return { tickets: all.slice(0, lines), frames };
}

type Listed = Pick<Ticket, 'key' | 'title'>;

/** Whether the room's list holds every ticket with a key, by that key. */
function holdsKeyed(stories: readonly Listed[], tickets: Ticket[]): boolean {
  return tickets.every((t) => !t.key || stories.some((s) => s.key === t.key));
}

/** Whether the room's list holds, under each title, as many stories without a key as the tickets carry. */
function holdsKeyless(stories: readonly Listed[], tickets: Ticket[]): boolean {
  const wanted = new Map<string, number>();
  for (const t of tickets) if (!t.key) wanted.set(t.title.trim(), (wanted.get(t.title.trim()) ?? 0) + 1);
  return [...wanted].every(([title, count]) => stories.filter((s) => !s.key && s.title === title).length >= count);
}

/**
 * Take the fragment out of the address once the room holds every ticket it
 * carries: a reload or a copied link must not import again, and only the
 * room's own list says the import went through.
 */
export function clearImported(
  location: Pick<Location, 'hash' | 'pathname' | 'search'>,
  history: Pick<History, 'replaceState' | 'state'>,
  stories: readonly Listed[],
): boolean {
  const { tickets } = sendable(location.hash);
  if (tickets.length === 0) return false;
  if (!holdsKeyed(stories, tickets) || !holdsKeyless(stories, tickets)) return false;
  history.replaceState(history.state, '', location.pathname + location.search);
  return true;
}
