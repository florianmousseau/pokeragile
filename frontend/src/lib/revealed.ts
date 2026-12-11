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

/** The cards the results still count whose voter left or turned observer after the reveal. */
export function absentVoters(room: RoomState, participants: Player[]): RevealedVote[] {
  if (room.state !== 'revealed') return [];
  const seated = new Set(participants.map((p) => p.id));
  return (room.results?.votes ?? []).filter((v) => !seated.has(v.id));
}
