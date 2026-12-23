import type { Story } from '#lib/useRoom.svelte.ts';

/** backend room.AssigneeAgent and room.AssigneePerson */
export const ASSIGNEES = ['agent', 'person'] as const;
export type Assignee = (typeof ASSIGNEES)[number];

function known(value: unknown): value is Assignee {
  return ASSIGNEES.includes(value as Assignee);
}

/** Who the host said takes the story; nothing for a value this page does not know. */
export function assigneeOf(story: Pick<Story, 'assignee'>): Assignee | '' {
  return known(story.assignee) ? story.assignee : '';
}

/** The "assign" command: position, then who takes the story, or nothing to take the mark off. */
export function assignPayload(index: number, assignee: string): string {
  return `${index},${known(assignee) ? assignee : ''}`;
}

/** The command a press sends: the choice, or nothing when it was already the one marked. */
export function togglePayload(index: number, marked: string, choice: Assignee): string {
  return assignPayload(index, marked === choice ? '' : choice);
}

/** Only the host marks, and only a story with a kept estimate. */
export function mayAssign(isHost: boolean, story: Pick<Story, 'estimate'>): boolean {
  return isHost && story.estimate !== '';
}

/** The column shows to the host once a story is kept, and to everyone once one is assigned. */
export function showsAssignees(isHost: boolean, stories: Story[]): boolean {
  return stories.some((story) => mayAssign(isHost, story) || assigneeOf(story) !== '');
}
