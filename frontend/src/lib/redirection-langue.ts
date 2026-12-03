import type { Lang } from '#lib/lang.svelte.ts';

/** Every home of the site, by language: English lives at the root. */
const ACCUEILS: Readonly<Record<Lang, string>> = { en: '/', fr: '/fr', es: '/es', de: '/de', pt: '/pt' };

/** What a cache must key the root on, since its answer depends on both. */
export const VARY_RACINE = 'Accept-Language, Cookie';

const LANGS = new Set<string>(Object.keys(ACCUEILS));

function langueChoisie(cookie: string): Lang | null {
	const chosen = /(?:^|;\s*)lang=([^;]+)/.exec(cookie)?.[1];
	return chosen !== undefined && LANGS.has(chosen) ? (chosen as Lang) : null;
}

/** A weight is 0 to 1 with three decimals at most (RFC 9110); anything else counts as a refusal. */
function poidsLu(param: string): number {
	const valeur = /^\s*q\s*=\s*(0(?:\.\d{0,3})?|1(?:\.0{0,3})?)\s*$/.exec(param)?.[1];
	return valeur === undefined ? 0 : Number(valeur);
}

/** The language of the header the site speaks with the highest weight, if any. */
export function langueAcceptee(header: string): Lang | null {
	const tags = header
		.split(',')
		.map((part, rang) => {
			const [tag, ...params] = part.trim().toLowerCase().split(';');
			const q = params.find((p) => /^\s*q\s*=/.test(p));
			return { base: tag.split('-')[0], poids: q === undefined ? 1 : poidsLu(q), rang };
		})
		.filter((t) => t.poids > 0 && LANGS.has(t.base))
		.sort((a, b) => b.poids - a.poids || a.rang - b.rang);
	return (tags[0]?.base as Lang | undefined) ?? null;
}

/**
 * The localized home a visitor of the root is sent to, or null to serve the
 * English one. Only `/` redirects, as the x-default of the homes: every other
 * address serves what was asked, so a shared link and a crawler land on it.
 * A language chosen on the site (the `lang` cookie) wins over the browser one,
 * and a request without Accept-Language, as Googlebot sends, stays in English.
 */
export function accueilDuVisiteur(pathname: string, cookie: string, acceptLanguage: string): string | null {
	if (pathname !== '/') return null;
	const voulue = langueChoisie(cookie) ?? langueAcceptee(acceptLanguage);
	return voulue === null || voulue === 'en' ? null : ACCUEILS[voulue];
}
