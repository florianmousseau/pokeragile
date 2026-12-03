import { describe, expect, it } from 'vitest';
import { brouillon, brouillonPour } from './brouillon-stories.svelte.ts';

describe('the stories draft', () => {
  it('belongs to its room: a draft typed in one is gone in the next', () => {
    brouillonPour('salle-a');
    brouillon.texte = 'Titre confidentiel';
    brouillonPour('salle-a');
    expect(brouillon.texte).toBe('Titre confidentiel');
    brouillonPour('salle-b');
    expect(brouillon.texte).toBe('');
  });
});
