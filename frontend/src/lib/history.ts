import type { RoomState, Story } from '#lib/useRoom.svelte.ts';
import { chunkLines } from '#lib/export.ts';
import { clearedKey, historyKey } from '#lib/seat.ts';

/**
 * The estimates and measures a team kept, held in each participant's browser
 * under the room address. The server keeps a room in memory only: it forgets
 * it a day after the last activity and at every restart, and a story is
 * delivered days after the vote. The first browser back replays what it kept.
 */
export type Kept = Pick<Story, 'key' | 'url' | 'title' | 'estimate' | 'actual' | 'at'>;

type HistoryStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** As many stories as a room holds. */
const MAX_KEPT = 100;

/** Under the burst the server allows one connection; the next arrival sends the rest. */
const MAX_FRAMES = 30;

function isKept(value: unknown): value is Kept {
  if (typeof value !== 'object' || value === null) return false;
  const story = value as Record<string, unknown>;
  return typeof story.title === 'string' && story.title !== ''
    && typeof story.estimate === 'string' && story.estimate !== '';
}

/** Read what the browser kept for a room; nothing when it cannot be read. */
export function loadHistory(storage: HistoryStorage, roomId: string): Kept[] {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(historyKey(roomId)) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter(isKept) : [];
  } catch {
    return [];
  }
}

function saveHistory(storage: HistoryStorage, roomId: string, kept: Kept[]): void {
  try {
    if (kept.length === 0) storage.removeItem(historyKey(roomId));
    else storage.setItem(historyKey(roomId), JSON.stringify(kept));
  } catch {
    // Private mode or a full quota: this browser just replays nothing.
  }
}

/**
 * The item a story names: its ticket key, or its title when it came from no
 * ticket. Two tickets may share a title and stay two stories.
 */
const storyId = (story: Pick<Story, 'key' | 'title'>) => (story.key ? `key:${story.key}` : `title:${story.title}`);

function keptOf({ key, url, title, estimate, actual, at }: Story): Kept {
  return { ...(key && { key }), ...(url && { url }), title, estimate, ...(actual && { actual }), ...(at && { at }) };
}

/**
 * What the browser holds after seeing the room's list. The room is right about
 * every story it lists: a kept estimate replaces the old one, a story left
 * without one is forgotten. The stories it does not list stay, oldest first.
 */
export function mergeHistory(kept: Kept[], stories: Story[]): Kept[] {
  const listed = new Map<string, Kept | null>();
  for (const story of stories) {
    const id = storyId(story);
    if (story.estimate) listed.set(id, keptOf(story));
    else if (!listed.get(id)) listed.set(id, null);
  }
  const byId = new Map(kept.map((story) => [storyId(story), story]));
  for (const [id, story] of listed) {
    if (story) byId.set(id, story);
    else byId.delete(id);
  }
  return [...byId.values()].slice(-MAX_KEPT);
}

function readMoment(storage: HistoryStorage, roomId: string): number {
  const moment = Number(storage.getItem(clearedKey(roomId)));
  return Number.isSafeInteger(moment) && moment > 0 ? moment : 0;
}

/**
 * The latest emptying of the list this browser knows of, its own or the
 * room's, kept for the day the server forgot it: a browser absent when the
 * list was emptied would otherwise bring the old stories back.
 */
function rememberClearing(storage: HistoryStorage, roomId: string, state: RoomState): number {
  const known = readMoment(storage, roomId);
  const told = state.clearedAt ?? 0;
  if (told > known) {
    try {
      storage.setItem(clearedKey(roomId), String(told));
    } catch {
      // Private mode or a full quota: the moment lives as long as the room.
    }
  }
  return Math.max(known, told);
}

/**
 * Bring the browser's copy up to date with a room state and, when `send` is
 * given (the first state after an arrival), replay the kept stories the room
 * does not hold. A list someone cleared takes the kept stories with it, and
 * the room learns of an emptying it forgot.
 */
export function syncHistory(
  storage: HistoryStorage, roomId: string, state: RoomState,
  send: ((type: string, payload: string) => unknown) | null,
): void {
  const stories = state.stories ?? [];
  const clearedAt = rememberClearing(storage, roomId, state);
  const before = state.cleared ? [] : loadHistory(storage, roomId).filter((story) => (story.at ?? 0) > clearedAt || clearedAt === 0);
  const kept = mergeHistory(before, stories);
  saveHistory(storage, roomId, kept);
  if (!send) return;
  if (clearedAt > (state.clearedAt ?? 0)) send('forget', String(clearedAt));
  const held = new Set(stories.map(storyId));
  const missing = kept.filter((story) => !held.has(storyId(story)));
  // A frame holds 4 KB: one story per line, in frames of whole lines.
  const frames = chunkLines(missing.map((story) => JSON.stringify(story)).join('\n'), 2500);
  for (const part of frames.slice(0, MAX_FRAMES)) send('restore', part);
}
