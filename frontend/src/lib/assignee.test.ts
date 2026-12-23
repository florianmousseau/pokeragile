import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import StoriesPanel from '#lib/StoriesPanel.svelte';
import { ASSIGNEES, assigneeOf, assignPayload, mayAssign, showsAssignees, togglePayload } from './assignee.ts';
import { translateActivity } from '#lib/i18n.ts';
import { DE, EN, ES, FR, PT } from '#lib/i18n/all.ts';
import { EN as T } from '#lib/i18n/en.ts';
import { EN as X } from '#lib/i18n/extras/en.ts';
import type { Story } from '#lib/useRoom.svelte.ts';

const kept: Story = { title: 'CSV export', estimate: '5' };
const toAgent: Story = { title: 'Login', estimate: '3', assignee: 'agent' };
const draft: Story = { title: 'Search', estimate: '' };

describe('the "assign" command', () => {
  it('names the position and who takes the story', () => {
    expect(assignPayload(0, 'agent')).toBe('0,agent');
    expect(assignPayload(12, 'person')).toBe('12,person');
  });

  it('takes the mark off with nothing after the comma', () => {
    expect(assignPayload(3, '')).toBe('3,');
  });

  it('never sends a value outside the two', () => {
    expect(assignPayload(1, 'robot')).toBe('1,');
    expect(assignPayload(1, 'https://example.com/repo')).toBe('1,');
  });

  it('marks on a press, and takes the mark off on a press of the one already marked', () => {
    expect(togglePayload(2, '', 'agent')).toBe('2,agent');
    expect(togglePayload(2, 'person', 'agent')).toBe('2,agent');
    expect(togglePayload(2, 'agent', 'agent')).toBe('2,');
  });
});

describe('who takes a story', () => {
  it('reads the two values and nothing else', () => {
    expect(assigneeOf(toAgent)).toBe('agent');
    expect(assigneeOf({ assignee: 'person' })).toBe('person');
    expect(assigneeOf(kept)).toBe('');
    expect(assigneeOf({ assignee: 'robot' })).toBe('');
  });

  it('lets the host alone mark, and only a kept story', () => {
    expect(mayAssign(true, kept)).toBe(true);
    expect(mayAssign(true, draft)).toBe(false);
    expect(mayAssign(false, kept)).toBe(false);
  });

  it('shows nothing new until a story is kept for the host, or assigned for the others', () => {
    expect(showsAssignees(true, [draft])).toBe(false);
    expect(showsAssignees(true, [draft, kept])).toBe(true);
    expect(showsAssignees(false, [draft, kept])).toBe(false);
    expect(showsAssignees(false, [kept, toAgent])).toBe(true);
  });
});

function panel(stories: Story[], isHost: boolean): string {
  const noop = () => true;
  return render(StoriesPanel, {
    props: { stories, current: 0, T, X, canRun: true, isHost, onAdd: noop, onClear: noop, onSelect: noop, onMeasure: noop, onAssign: noop },
  }).body;
}

/** The accessible names of the groups of buttons that mark a story. */
function choices(html: string): string[] {
  return html.split('role="group" aria-label="').slice(1).map((part) => part.slice(0, part.indexOf('"')));
}

/** What the assignee cell of each story reads, tags and markers left out. */
function cells(html: string): string[] {
  return html.split('data-testid="story-assignee">').slice(1)
    .map((part) => part.slice(0, part.indexOf('</td>')).split('<').map((piece) => piece.slice(piece.indexOf('>') + 1)).join('').trim());
}

describe('the stories panel', () => {
  it('gives the host two named buttons per kept story, and none on a story without estimate', () => {
    const html = panel([kept, draft, toAgent], true);
    expect(choices(html)).toEqual(['Who takes “CSV export”', 'Who takes “Login”']);
    expect(cells(html)).toEqual(['AI agentHuman', '-', 'AI agentHuman']);
    expect(html).toContain('>Goes to</th>');
  });

  it('says which one is marked to a screen reader, not by colour alone', () => {
    const pressed = panel([toAgent], true).split('<button').slice(1)
      .filter((button) => button.includes('aria-pressed="true"')).map((button) => button.slice(button.indexOf('>') + 1, button.indexOf('</button>')));
    expect(pressed).toEqual(['AI agent']);
  });

  it('shows a guest the assignee in words, with no control', () => {
    const html = panel([kept, toAgent], false);
    expect(choices(html)).toEqual([]);
    expect(cells(html)).toEqual(['-', 'AI agent']);
  });

  it('shows a guest nothing new while no story is assigned', () => {
    const html = panel([kept, draft], false);
    expect(html).not.toContain('Goes to');
    expect(html).not.toContain('story-assignee');
  });

  it('shows the host nothing new while no story is kept', () => {
    expect(panel([draft], true)).not.toContain('Goes to');
  });
});

describe('the words, in the five languages', () => {
  const all = { fr: FR, en: EN, es: ES, de: DE, pt: PT };

  it.each(Object.entries(all))('names the control, its choices and both states in %s', (_, words) => {
    const said = [words.assign.col, ...ASSIGNEES.map((a) => words.assign[a]), words.readiness.ready, words.readiness.missing];
    for (const word of said) expect(word.trim()).not.toBe('');
    expect(new Set(said).size).toBe(said.length);
    expect(words.assign.label('CSV export')).toContain('CSV export');
    expect(translateActivity('assigned', 'CSV export', words)).toContain('CSV export');
  });

  it('says it differently in each language', () => {
    const texts = Object.values(all);
    expect(new Set(texts.map((w) => w.readiness.missing)).size).toBe(5);
    expect(new Set(texts.map((w) => w.assign.label('x'))).size).toBe(5);
  });

  it('promises nothing about what an agent will deliver', () => {
    for (const words of Object.values(all)) {
      expect(`${words.readiness.ready} ${words.assign.agent}`).not.toMatch(/will|guarant|garant|réussi|sicher|seguro/i);
    }
  });
});
