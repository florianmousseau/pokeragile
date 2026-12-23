import { historyKey, keptEstimates, nameOf, newRoomId, pendingOf, roomAddress, roomOf, storedWithout } from './src/room.js';
import { activeTab, forget, forgetOlder, openTab, recall, remember, requestIn, storedIn } from './src/tab.js';
import { trackerName, trackerOf } from './src/trackers.js';
import { counted, named, wordsOf } from './src/words.js';

/** The estimates read in a room, waiting for the click on the tracker. */
const PENDING = 'pending';
/** Estimates nobody wrote within this time are forgotten, as a room is. */
const PENDING_DAYS = 7;

const words = wordsOf(navigator.language);
const main = document.getElementById('main');

function add(tag, text, parent = main) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function button(text, run, quiet = false) {
  const element = add('button', text);
  element.type = 'button';
  if (quiet) element.className = 'quiet';
  element.addEventListener('click', () => {
    element.disabled = true;
    void run(element);
  });
  return element;
}

function line(parent, left, right, out = false) {
  const item = add('li', '', parent);
  if (out) item.className = 'out';
  add('span', left, item);
  add('span', right, item);
  return item;
}

/** In a room: keep what it estimated for the click on the tracker. */
async function showRoom(tab, roomId) {
  const stored = await storedIn(tab.id, historyKey(roomId));
  if (stored === undefined) {
    add('p', words.unreadable);
    return;
  }
  const opened = await recall(`board:${roomId}`);
  // Only the tickets the extension imported may be written back; a room opened before it kept them keeps the tracker check alone.
  const board = typeof opened === 'string' ? opened : (opened?.address ?? null);
  const pending = pendingOf(stored, Array.isArray(opened?.keys) ? opened.keys : null, Array.isArray(opened?.urls) ? opened.urls : null);
  const kept = keptEstimates(pending, null);
  if (kept.length === 0) {
    add('p', words.noKept);
    return;
  }
  await remember({ [PENDING]: { stored: pending, board, kept: Date.now() } });
  const site = trackerName(kept[0].url);
  add('p', named(counted(words.kept, kept.length), site));
  const listing = add('ul', '');
  for (const story of kept) line(listing, nameOf(story), story.estimate);
  if (board) button(named(words.backToBoard, site), () => openTab(board));
}

/** Drops the estimates of the tracker just written, keeps those of any other. */
async function keepOthers(pending, origin) {
  const rest = storedWithout(pending.stored, origin);
  if (rest === null) await forget(PENDING);
  else await remember({ [PENDING]: { ...pending, stored: rest } });
}

/** On a board, with estimates waiting: list them, and write on confirmation only. */
async function showWrite(request, { tracker, board }, pending) {
  if (typeof pending.kept === 'number' && Date.now() - pending.kept > PENDING_DAYS * 86_400_000) {
    await forget(PENDING);
    return;
  }
  const kept = keptEstimates(pending.stored, board.origin);
  if (kept.length === 0) return;
  // A field belongs to a board: estimates from another board of the same site wait for it.
  const from = typeof pending.board === 'string' ? tracker.boardOf(pending.board) : null;
  if (from && (from.origin !== board.origin || from.id !== board.id)) {
    add('p', named(words.otherBoard, tracker.name));
    button(named(words.backToBoard, tracker.name), () => openTab(pending.board));
    return;
  }
  const fits = (points) => points !== null && tracker.accepts(points);
  const estimates = kept.filter(({ points }) => fits(points));
  add('p', named(words.toWrite, tracker.name));
  const listing = add('ul', '');
  const lines = new Map();
  for (const story of kept) {
    const { key, estimate, points } = story;
    const item = line(listing, nameOf(story), fits(points) ? estimate : `${estimate} (${points === null ? words.leftOut : words.notHeld})`, !fits(points));
    lines.set(key, item.lastChild);
  }
  const choice = `field:${board.origin}:${board.id}`;
  const { fields, identified, refused } = await tracker.pointsFields(request, board);
  if (fields.length === 0) {
    add('p', named(words[refused ? tracker.refused : tracker.noField], tracker.name));
    return;
  }
  // A field the board does not name is written only once the user chose it.
  let field = identified ? fields[0] : null;
  let confirm = null;
  if (fields.length > 1 || !identified) {
    const chosen = await recall(choice);
    field = fields.find(({ id }) => id === chosen) ?? field;
    const label = add('label', `${words.field} `);
    const select = add('select', '', label);
    if (!field) {
      const none = add('option', words.chooseField, select);
      none.value = '';
      none.disabled = true;
      none.selected = true;
    }
    for (const { id, name } of fields) {
      const option = add('option', name, select);
      option.value = id;
      option.selected = id === field?.id;
    }
    select.addEventListener('change', () => {
      field = fields.find(({ id }) => id === select.value) ?? field;
      if (!field) return;
      void remember({ [choice]: field.id });
      if (confirm) confirm.disabled = false;
    });
  } else {
    add('p', `${words.field} ${field.name}`);
  }
  if (estimates.length > 0) {
    if (tracker.name === 'Linear') add('p', words.scale);
    confirm = button(counted(words.confirm, estimates.length), async () => {
      if (!field) return;
      const written = await tracker.writePoints(request, field, estimates.map(({ key, url, points }) => ({ key, url, points })), board);
      const asked = new Map(estimates.map(({ key, points }) => [key, points]));
      for (const { key, status, points } of written) {
        const moved = points !== undefined && points !== asked.get(key);
        const done = moved ? counted(words.rounded, points) : words.written;
        lines.get(key).textContent = status === 204 ? done : named(counted(words.notWritten, status), tracker.name);
      }
      if (written.every(({ status }) => status === 204)) await keepOthers(pending, board.origin);
    });
    confirm.disabled = !field;
  }
  button(words.forget, async () => {
    await forget(PENDING);
    globalThis.close();
  }, true);
}

/** On a board: open a room with its tickets. */
async function showOpen(request, { tracker, board }, address) {
  const status = add('p', words.reading);
  const tickets = await tracker.readBoard(request, board);
  if (tickets === null || tickets.length === 0) {
    status.textContent = named(tickets === null ? words[tracker.refused] : words.noTicket, tracker.name);
    return;
  }
  status.remove();
  button(counted(words.open, tickets.length), async () => {
    const roomId = newRoomId();
    await remember({ [`board:${roomId}`]: { address: tracker.boardAddressOf(address), keys: tickets.map(({ key }) => key), urls: tickets.map(({ url }) => url), le: Date.now() } });
    await openTab(roomAddress(roomId, tickets));
    globalThis.close();
  });
}

async function show() {
  await forgetOlder('board:', PENDING_DAYS * 86_400_000);
  const tab = await activeTab();
  const address = tab?.url ?? '';
  const roomId = roomOf(address);
  if (roomId) return showRoom(tab, roomId);
  const shown = trackerOf(address);
  if (!shown) return void add('p', words.elsewhere);
  const request = requestIn(tab.id);
  const pending = await recall(PENDING);
  if (pending) await showWrite(request, shown, pending);
  await showOpen(request, shown, address);
}

void show();
