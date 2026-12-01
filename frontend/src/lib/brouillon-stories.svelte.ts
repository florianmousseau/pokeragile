/**
 * The stories being typed, shared by every StoriesPanel: the panel lives in the
 * options while the list is empty and on the page once it is not, so the first
 * story added by someone else moves it, and a draft held inside it was lost.
 */
export const brouillon = $state({ texte: '' });
