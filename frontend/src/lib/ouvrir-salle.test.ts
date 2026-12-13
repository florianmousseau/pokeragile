import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { requeteEquipe } from './equipe.ts';
import { JEU_PAR_DEFAUT, ouvrirSalle } from './ouvrir-salle.ts';

const reponse = (ok: boolean, corps: unknown) => ({ ok, json: async () => corps }) as Response;

describe('ouvrirSalle', () => {
  it('posts the default deck and returns the room address', async () => {
    const lire = vi.fn(async () => reponse(true, { id: 'abc123' }));
    const adresse = await ouvrirSalle('https://api.test', lire as unknown as typeof fetch);
    expect(adresse).toBe(`/abc123${requeteEquipe('', '', JEU_PAR_DEFAUT)}`);
    const [url, init] = lire.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.test/rooms');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ cards: JEU_PAR_DEFAUT });
  });

  it('returns null when the server refuses', async () => {
    expect(await ouvrirSalle('https://api.test', (async () => reponse(false, {})) as unknown as typeof fetch)).toBeNull();
  });

  it('returns null when the answer carries no room', async () => {
    expect(await ouvrirSalle('https://api.test', (async () => reponse(true, {})) as unknown as typeof fetch)).toBeNull();
  });

  it('returns null when the network fails', async () => {
    const lire = (async () => {
      throw new Error('offline');
    }) as unknown as typeof fetch;
    expect(await ouvrirSalle('https://api.test', lire)).toBeNull();
  });
});

describe('scrum poker page', () => {
  const page = readFileSync(new URL('../routes/scrum-poker/+page.svelte', import.meta.url), 'utf8');

  it('opens a room from the page and keeps a plain link to the home form', () => {
    // Without script, or before hydration, the button is still a link to `/`.
    expect(page).toMatch(/<a href="\/" class="btn" onclick=\{ouvrir\}/);
    expect(page).toContain("goto(adresse ?? '/')");
  });
});
