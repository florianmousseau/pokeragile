import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import Cards from '#lib/Cards.svelte';
import { EN as T } from '#lib/i18n/en.ts';

const cards = ['1', '2', '3', '5', '?'];

function deck(references?: { card: string; title: string }[]): string {
  return render(Cards, { props: { cards, references, vote: '', revealed: false, T, onVote: () => {} } }).body;
}

/** Each list item of the deck, as markup. */
const items = (html: string): string[] => html.split('<li').slice(1);

describe('the deck of a room', () => {
  it('shows under a card the story the team delivered like it, and names it to a screen reader', () => {
    const html = items(deck([{ card: '3', title: 'Reset password by email' }, { card: '5', title: 'Export the invoices as CSV' }]));
    expect(html).toHaveLength(5);
    expect(html[2]).toContain('aria-describedby="ref-2"');
    expect(html[2]).toContain('id="ref-2"');
    expect(html[2]).toContain('>Reset password by email</p>');
    expect(html[3]).toContain('>Export the invoices as CSV</p>');
  });

  it('adds nothing to a card without a reference, nor to a room that has none yet', () => {
    const html = items(deck([{ card: '3', title: 'Reset password by email' }]));
    expect(html[0]).not.toContain('class="reference');
    expect(html[0]).not.toContain('aria-describedby');
    expect(deck()).not.toContain('reference');
    expect(deck([])).not.toContain('aria-describedby');
  });

  it('escapes a title typed by a participant', () => {
    expect(deck([{ card: '1', title: '<img src=x onerror=1>' }])).not.toContain('<img');
  });
});
