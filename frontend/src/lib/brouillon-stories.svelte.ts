/**
 * The stories being typed, shared by every StoriesPanel: the panel lives in the
 * options while the list is empty and on the page once it is not, so the first
 * story added by someone else moves it, and a draft held inside it was lost.
 */
export const brouillon = $state({ texte: '' });

let salleDuBrouillon = '';

/** A draft belongs to its room: titles typed in one never show up in the next. */
export function brouillonPour(salle: string): void {
  if (salle === salleDuBrouillon) return;
  salleDuBrouillon = salle;
  brouillon.texte = '';
}
