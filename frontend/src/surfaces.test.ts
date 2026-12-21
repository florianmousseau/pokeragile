/*
 * No thick side rule and no cream background: one pixel all around, or nothing.
 */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sources = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.(svelte|css|html)$/.test(file))
  .map((file) => join('src', file));

const SIDE_RULE =
  /border-(?:left|right|inline-start|inline-end)(?:-width)?:\s*(?:[2-9]|\d{2,})(?:\.\d+)?px|inset\s+-?[2-9]px\s+0\s+0/i;

/** Light, and clearly more red than blue. */
export const isCream = (hex: string): boolean => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r > 225 && g > 215 && b > 190 && r - b >= 8 && r >= g;
};

describe('surfaces', () => {
  it('draws no side rule of two pixels or more', () => {
    expect(sources.length).toBeGreaterThan(40);
    expect(sources.filter((file) => SIDE_RULE.test(readFileSync(file, 'utf8')))).toEqual([]);
  });

  it('paints no cream background', () => {
    expect(isCream('#faf7f0')).toBe(true);
    const found = sources.flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/background(?:-color)?:\s*(#[0-9a-f]{6})\b/gi)]
        .filter((match) => isCream(match[1]))
        .map((match) => `${file} ${match[1]}`)
    );
    expect(found).toEqual([]);
  });
});
