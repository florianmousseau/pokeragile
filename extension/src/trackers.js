import * as jira from './jira.js';
import * as linear from './linear.js';

/** The trackers the extension reads, each with the same five functions. */
const TRACKERS = [
  { ...linear, name: 'Linear' },
  // Any number fits a Jira field; its addresses carry no name, so it is asked last.
  { ...jira, name: 'Jira', accepts: (/** @type {number} */ _points) => true },
];

/**
 * The tracker and the board an address shows, or null when it is none.
 * @param {string} address
 */
export function trackerOf(address) {
  for (const tracker of TRACKERS) {
    const board = tracker.boardOf(address);
    if (board) return { tracker, board };
  }
  return null;
}

/**
 * The name of the tracker a ticket comes from.
 * @param {string} url the address of the ticket
 */
export const trackerName = (url) => (url.startsWith('https://linear.app/') ? 'Linear' : 'Jira');
