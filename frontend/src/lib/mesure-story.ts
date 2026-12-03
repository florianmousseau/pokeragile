import type { Actual, Story } from '#lib/useRoom.svelte.ts';

/** What the room compares two delivered stories on: the lines that changed. */
export function linesOf(story: Story): number | null {
  return story.actual ? story.actual.added + story.actual.removed : null;
}

/** True when the delivered story looks like another card than the one the team kept. */
export function isGap(story: Story): boolean {
  return !!story.looksLike && story.looksLike !== story.estimate;
}

/**
 * The "measure" command: position, files, lines added, lines removed, then
 * tests and minutes, which a person does not enter: those already reported stay.
 */
export function measurePayload(index: number, a: Pick<Actual, 'files' | 'added' | 'removed'>, before?: Pick<Actual, 'tests' | 'minutes'> | null): string {
  return [index, a.files, a.added, a.removed, before?.tests ?? 0, before?.minutes ?? 0].join(',');
}
