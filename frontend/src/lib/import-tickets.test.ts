import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { clearImported, fragmentOf, importFromFragment, ticketsOf } from './import-tickets.ts';

const sprint = [
  { key: 'PAY-12', url: 'https://acme.atlassian.net/browse/PAY-12', title: 'Remboursement par carte, \u00E0 l\u2019unit\u00E9' },
  { key: '#34', url: 'https://github.com/acme/shop/issues/34', title: 'Search' },
  { title: 'No ticket' },
];

function page(hash: string) {
  const location = { hash, pathname: '/team42', search: '?cards=1,2,3' };
  const replaced: string[] = [];
  const history = { state: { kit: 1 }, replaceState: (_s: unknown, _t: string, url: string) => { replaced.push(url); } };
  return { location, history, replaced };
}

describe('ticketsOf', () => {
  it('reads back what fragmentOf wrote, accents included', () => {
    expect(ticketsOf(fragmentOf(sprint))).toEqual(sprint);
  });

  it('drops what is not a ticket, and a link that is not https', () => {
    const hash = fragmentOf([
      { key: 'A', url: 'javascript:alert(1)', title: 'script' },
      { key: 7, title: 'numeric key' },
      { key: 'B', title: '   ' },
      'a string',
      null,
    ] as never);
    expect(ticketsOf(hash)).toEqual([{ key: 'A', title: 'script' }, { title: 'numeric key' }]);
  });

  it('reads nothing from another fragment or a damaged one', () => {
    expect(ticketsOf('#stories-title')).toEqual([]);
    expect(ticketsOf('#import=%%%')).toEqual([]);
    expect(ticketsOf('#import=' + btoa('{"title":"not a list"}'))).toEqual([]);
  });

  it('stops at the hundred stories a room holds', () => {
    const many = Array.from({ length: 130 }, (_, i) => ({ key: `K-${i}`, title: `Story ${i}` }));
    expect(ticketsOf(fragmentOf(many))).toHaveLength(100);
  });
});

describe('importFromFragment', () => {
  it('sends one ticket per line and leaves the address alone', () => {
    const { location, replaced } = page(fragmentOf(sprint));
    const sent: [string, string][] = [];
    const count = importFromFragment(location, (type, payload) => { sent.push([type, payload]); return true; });
    expect(count).toBe(3);
    expect(sent.map(([type]) => type)).toEqual(['importStories']);
    expect(sent[0][1].split('\n').map((line) => JSON.parse(line))).toEqual(sprint);
    expect(replaced).toEqual([]);
  });

  it('keeps every frame under the 4 KB a socket frame holds', () => {
    const many = Array.from({ length: 100 }, (_, i) => ({
      key: `PAY-${i}`, url: `https://acme.atlassian.net/browse/PAY-${i}`, title: 'é'.repeat(200),
    }));
    const sent: string[] = [];
    importFromFragment(page(fragmentOf(many)).location, (_type, payload) => { sent.push(payload); return true; });
    expect(sent.length).toBeGreaterThan(1);
    for (const payload of sent) expect(JSON.stringify({ type: 'importStories', payload, round: 0 }).length).toBeLessThan(4096);
    expect(sent.join('\n').split('\n')).toHaveLength(100);
  });

  // Codex review of PR 550: past the frames one connection sends, tickets were announced and awaited.
  it('counts and awaits only the tickets the frames it may send carry', () => {
    const heavy = Array.from({ length: 100 }, (_, i) => ({ key: `PAY-${i}`, title: '"'.repeat(255) }));
    const { location, history } = page(fragmentOf(heavy));
    const sent: string[] = [];
    const count = importFromFragment(location, (_type, payload) => { sent.push(payload); return true; });
    expect(count).toBeLessThan(100);
    expect(sent.join('\n').split('\n')).toHaveLength(count);
    const listed = heavy.slice(0, count).map(({ key }) => ({ key, title: 'x' }));
    expect(clearImported(location, history, listed)).toBe(true);
  });

  it('says nothing was sent when the room did not take it', () => {
    expect(importFromFragment(page(fragmentOf(sprint)).location, () => false)).toBe(0);
  });
});

describe('clearImported', () => {
  // Codex audit of 2026-12-20: the fragment went at the send, before the room had the list.
  it('keeps the fragment until the room holds every ticket, then takes it out', () => {
    const { location, history, replaced } = page(fragmentOf(sprint));
    expect(clearImported(location, history, [])).toBe(false);
    expect(clearImported(location, history, [{ key: 'PAY-12', title: 'x' }, { key: '#34', title: 'Search' }])).toBe(false);
    expect(replaced).toEqual([]);
    const all = [{ key: 'PAY-12', title: 'x' }, { key: '#34', title: 'Search' }, { title: 'No ticket' }];
    expect(clearImported(location, history, all)).toBe(true);
    expect(replaced).toEqual(['/team42?cards=1,2,3']);
  });

  // Codex review of PR 550: one story could stand for two tickets of the same title without a key.
  it('waits for as many stories without a key as the tickets carry under one title', () => {
    const { location, history } = page(fragmentOf([{ title: 'Same' }, { title: 'Same' }]));
    expect(clearImported(location, history, [{ title: 'Same' }])).toBe(false);
    expect(clearImported(location, history, [{ title: 'Same' }, { title: 'Same' }])).toBe(true);
  });
});

describe('the room page', () => {
  it('downloads the import code only when the address carries an import', () => {
    const source = readFileSync(new URL('./useRoom.svelte.ts', import.meta.url), 'utf8');
    expect(source).not.toMatch(/^import .*import-tickets/m);
    expect(source).toMatch(/hash\.startsWith\('#import='\)[\s\S]{0,80}import\('#lib\/import-tickets\.ts'\)/);
  });
});
