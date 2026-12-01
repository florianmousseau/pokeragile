import { describe, expect, it } from 'vitest';
import { cheminQr, estUneGrille } from './qr.ts';

describe('cheminQr', () => {
  it('draws one square per dark module', () => {
    expect(cheminQr(['10', '01'])).toBe('M0 0h1v1h-1zM1 1h1v1h-1z');
  });
  it('draws nothing for a light grid', () => {
    expect(cheminQr(['00'])).toBe('');
  });
});

describe('estUneGrille', () => {
  it('accepts a square of 0 and 1 rows and nothing else', () => {
    expect(estUneGrille(['10', '01'])).toBe(true);
    expect(estUneGrille(undefined)).toBe(false);
    expect(estUneGrille([])).toBe(false);
    expect(estUneGrille(['10', '0'])).toBe(false);
    expect(estUneGrille([1, 0])).toBe(false);
    expect(estUneGrille(['1x', '01'])).toBe(false);
  });
});
