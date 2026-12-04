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
 * Send the tickets of the address fragment to the room, then take the fragment
 * out of the address: a reload or a copied link must not import again. A
 * fragment that could not be sent whole stays for the next arrival.
 */
export function importFromFragment(
  location: Pick<Location, 'hash' | 'pathname' | 'search'>,
  history: Pick<History, 'replaceState' | 'state'>,
  send: (type: string, payload: string) => boolean,
): number {
  const tickets = ticketsOf(location.hash);
  // A frame holds 4 KB once serialized: one ticket per line, in frames of whole lines.
  const frames = chunkLines(tickets.map((t) => JSON.stringify(t)).join('\n'), 3000, jsonLength).slice(0, MAX_FRAMES);
  if (!frames.every((frame) => send('importStories', frame))) return 0;
  history.replaceState(history.state, '', location.pathname + location.search);
  return tickets.length;
}
