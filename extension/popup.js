import { boardAddressOf, boardOf, pointsFields, readBoard, writePoints } from './src/jira.js';
import { historyKey, keptEstimates, newRoomId, pendingOf, roomAddress, roomOf, storedWithout } from './src/room.js';
import { activeTab, forget, forgetOlder, openTab, recall, remember, requestIn, storedIn } from './src/tab.js';
import { counted, wordsOf } from './src/words.js';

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
  const pending = pendingOf(stored, Array.isArray(opened?.keys) ? opened.keys : null);
  const kept = keptEstimates(pending, null);
  if (kept.length === 0) {
    add('p', words.noKept);
    return;
  }
  await remember({ [PENDING]: { stored: pending, board, kept: Date.now() } });
  add('p', counted(words.kept, kept.length));
  const listing = add('ul', '');
  for (const { key, estimate } of kept) line(listing, key, estimate);
  if (board) button(words.backToBoard, () => openTab(board));
}

/** Drops the estimates of the tracker just written, keeps those of any other. */
async function keepOthers(pending, origin) {
  const rest = storedWithout(pending.stored, origin);
  if (rest === null) await forget(PENDING);
  else await remember({ [PENDING]: { ...pending, stored: rest } });
}

/** On a board, with estimates waiting: list them, and write on confirmation only. */
async function showWrite(request, board, pending) {
  if (typeof pending.kept === 'number' && Date.now() - pending.kept > PENDING_DAYS * 86_400_000) {
    await forget(PENDING);
    return;
  }
  const kept = keptEstimates(pending.stored, board.origin);
  if (kept.length === 0) return;
  // A field belongs to a board: estimates from another board of the same site wait for it.
  const from = typeof pending.board === 'string' ? boardOf(pending.board) : null;
  if (from && (from.origin !== board.origin || from.id !== board.id)) {
    add('p', words.otherBoard);
    button(words.backToBoard, () => openTab(pending.board));
    return;
  }
  const estimates = kept.filter((story) => story.points !== null);
  add('p', words.toWrite);
  const listing = add('ul', '');
  const lines = new Map();
  for (const { key, estimate, points } of kept) {
    const item = line(listing, key, points === null ? `${estimate} (${words.leftOut})` : estimate, points === null);
    lines.set(key, item.lastChild);
  }
  const choice = `field:${board.origin}:${board.id}`;
  const { fields, identified } = await pointsFields(request, board);
  if (fields.length === 0) {
    add('p', words.noField);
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
    confirm = button(counted(words.confirm, estimates.length), async () => {
      if (!field) return;
      const written = await writePoints(request, field, estimates.map(({ key, points }) => ({ key, points })));
      for (const { key, status } of written) {
        lines.get(key).textContent = status === 204 ? words.written : counted(words.notWritten, status);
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
async function showOpen(request, board, address) {
  const status = add('p', words.reading);
  const tickets = await readBoard(request, board);
  if (tickets === null || tickets.length === 0) {
    status.textContent = tickets === null ? words.refused : words.noTicket;
    return;
  }
  status.remove();
  button(counted(words.open, tickets.length), async () => {
    const roomId = newRoomId();
    await remember({ [`board:${roomId}`]: { address: boardAddressOf(address), keys: tickets.map(({ key }) => key), le: Date.now() } });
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
  const board = boardOf(address);
  if (!board) return void add('p', words.elsewhere);
  const request = requestIn(tab.id);
  const pending = await recall(PENDING);
  if (pending) await showWrite(request, board, pending);
  await showOpen(request, board, address);
}

void show();
