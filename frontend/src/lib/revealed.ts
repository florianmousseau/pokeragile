import type { Player, RevealedVote, RoomState } from '#lib/useRoom.svelte.ts';

/**
 * The card a participant shows: on a revealed round, the one the results were
 * computed on, which a role change after the reveal no longer erases.
 */
export function shownVote(room: RoomState, player: Player): string {
  const frozen = room.state === 'revealed' ? room.results?.votes : undefined;
  if (!frozen) return player.vote;
  return frozen.find((v) => v.id === player.id)?.vote ?? '';
}

/** backend room.ReadinessReady and room.ReadinessMissing */
export type Readiness = 'ready' | 'missing';

/**
 * What an assistant declared with its vote, once the round is revealed. A
 * value this page does not know shows nothing.
 */
export function declaredReadiness(room: RoomState, player: Player): Readiness | '' {
  const said = room.state === 'revealed' ? player.readiness : '';
  return said === 'ready' || said === 'missing' ? said : '';
}

/** The words for it, or nothing while there is nothing to show or no words yet. */
export function readinessLabel(room: RoomState, player: Player, words?: Record<Readiness, string> | null): string {
  const said = declaredReadiness(room, player);
  return said && words ? words[said] : '';
}

/** The cards the results still count whose voter left or turned observer after the reveal. */
export function absentVoters(room: RoomState, participants: Player[]): RevealedVote[] {
  if (room.state !== 'revealed') return [];
  const seated = new Set(participants.map((p) => p.id));
  return (room.results?.votes ?? []).filter((v) => !seated.has(v.id));
}
