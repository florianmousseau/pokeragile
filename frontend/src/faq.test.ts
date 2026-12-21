/*
 * A question declared to search engines is a question the visitor reads.
 */
import { expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const HEADING =
  /<h2[^>]*>(?:FAQ|Frequently asked questions|Questions fréquentes|Häufig gestellte Fragen|Preguntas frecuentes|Perguntas frequentes)<\/h2>/;

const declaring = readdirSync('src/routes', { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('+page.svelte'))
  .map((file) => ({ file, source: readFileSync(join('src/routes', file), 'utf8') }))
  .filter(({ source }) => source.includes('FAQPage'));

it('declares questions only on a page that shows some', () => {
  expect(declaring.length).toBeGreaterThan(10);
  expect(declaring.filter(({ source }) => !HEADING.test(source)).map(({ file }) => file)).toEqual([]);
});
