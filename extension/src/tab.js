/**
 * The two things the popup does inside the tab the user clicked on, both
 * allowed by that click alone (`activeTab`): a request to the tracker with the
 * session of the page, and a read of what the room page kept.
 */

import { GITHUB_API } from './github.js';
import { LINEAR_API } from './linear.js';

const api = globalThis.browser ?? globalThis.chrome;

/** A tracker page may go on loading for long after it shows: none of the two waits for its end. */
const inTab = (tabId) => ({ target: { tabId }, injectImmediately: true });

/** Runs in the tracker tab. Self-contained: the browser serializes it. */
async function call(path, init) {
  const jira = path.startsWith('/rest/');
  const github = !jira && path.startsWith('/');
  const response = await fetch(path, {
    ...init,
    credentials: jira || github ? 'same-origin' : 'include',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(jira && { 'X-Atlassian-Token': 'no-check' }),
      ...(github && { 'X-Requested-With': 'XMLHttpRequest', 'GitHub-Verified-Fetch': 'true' }),
    },
  });
  const text = await response.text();
  try {
    return { status: response.status, body: JSON.parse(text) };
  } catch {
    return { status: response.status, body: null };
  }
}

/** The `request` of a tracker, run in this tab. Only the REST API of Jira, the items of a GitHub Project and the API of Linear are reachable. */
export const requestIn = (tabId) => async (path, init) => {
  if (!path.startsWith('/rest/') && !GITHUB_API.test(path) && path !== LINEAR_API) throw new Error('not a tracker API');
  try {
    const [{ result }] = await api.scripting.executeScript({ ...inTab(tabId), func: call, args: [path, init ?? {}] });
    return result ?? { status: 0, body: null };
  } catch {
    return { status: 0, body: null };
  }
};

/** What the room page wrote under a key of its own storage; undefined when the page could not be read. */
export async function storedIn(tabId, key) {
  try {
    const [{ result }] = await api.scripting.executeScript({ ...inTab(tabId), func: (k) => localStorage.getItem(k), args: [key] });
    return result ?? null;
  } catch {
    return undefined;
  }
}

export const activeTab = async () => (await api.tabs.query({ active: true, currentWindow: true }))[0];
export const openTab = (url) => api.tabs.create({ url });
export const remember = (values) => api.storage.local.set(values);
export const forget = (key) => api.storage.local.remove(key);
export const recall = async (key) => (await api.storage.local.get(key))[key] ?? null;

/** Forgets the entries under this prefix whose `le` is older than `ageMs`, and those that carry none. */
export async function forgetOlder(prefix, ageMs, now = Date.now()) {
  const all = await api.storage.local.get(null);
  const old = Object.keys(all).filter((key) => key.startsWith(prefix) && !(typeof all[key]?.le === 'number' && now - all[key].le <= ageMs));
  if (old.length > 0) await api.storage.local.remove(old);
}
