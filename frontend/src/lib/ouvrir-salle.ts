import { requeteEquipe } from '#lib/equipe.ts';

export const JEU_PAR_DEFAUT = ['1', '2', '3', '5', '8', '13', '21', '?'];
const DELAI_MS = 15000;

/**
 * Open a room with the default deck and return its address, or null when the
 * server did not answer: the caller then falls back to the home form.
 */
export async function ouvrirSalle(api: string, lire: typeof fetch = fetch): Promise<string | null> {
  try {
    const res = await lire(`${api}/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cards: JEU_PAR_DEFAUT }),
      signal: AbortSignal.timeout(DELAI_MS),
    });
    if (!res.ok) return null;
    const { id } = await res.json();
    return typeof id === 'string' && id ? `/${id}${requeteEquipe('', '', JEU_PAR_DEFAUT)}` : null;
  } catch {
    return null;
  }
}
