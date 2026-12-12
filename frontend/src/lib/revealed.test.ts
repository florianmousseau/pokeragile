import { describe, expect, it } from 'vitest';
import { absentVoters, shownVote } from './revealed.ts';
import type { Player, RoomState } from '#lib/useRoom.svelte.ts';

const alice: Player = { id: 'p1', name: 'Alice', vote: '3', observer: false };
const bob: Player = { id: 'p2', name: 'Bob', vote: '', observer: true };

function room(state: 'voting' | 'revealed', votes?: { id: string; name: string; vote: string }[]): RoomState {
  return {
    id: 'r', cards: ['3', '8'], state, round: 1, activity: [], host: 'p1', locked: false, timerEnd: 0,
    players: [alice, bob],
    results: state === 'revealed' ? { avg: '5.5', median: '5.5', min: '3', max: '8', dist: { '3': 1, '8': 1 }, votes } : null,
  };
}

describe('revealed votes', () => {
  it('keeps the card of a voter turned observer after the reveal', () => {
    const r = room('revealed', [{ id: 'p1', name: 'Alice', vote: '3' }, { id: 'p2', name: 'Bob', vote: '8' }]);
    expect(absentVoters(r, [alice])).toEqual([{ id: 'p2', name: 'Bob', vote: '8' }]);
    expect(shownVote(r, alice)).toBe('3');
  });

  it('shows no card for a seat that joined after the reveal', () => {
    const late: Player = { id: 'p3', name: 'Carol', vote: '', observer: false };
    expect(shownVote(room('revealed', []), late)).toBe('');
  });

  it('reads the live seats while voting and from a server without frozen votes', () => {
    expect(absentVoters(room('voting'), [alice])).toEqual([]);
    expect(absentVoters(room('revealed'), [alice])).toEqual([]);
    expect(shownVote(room('revealed'), alice)).toBe('3');
  });
});
