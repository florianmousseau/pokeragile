/**
 * What the popup says, in the five languages of PokerAgile. `{n}` is a count.
 * @typedef {typeof en} Words
 */

const en = {
  elsewhere: 'Open a Jira sprint or backlog, then click here.',
  reading: 'Reading the board',
  refused: 'Jira did not give the tickets. Sign in to Jira, then click again.',
  noTicket: 'No ticket to estimate on this board.',
  open: 'Open a room with {n} tickets',
  noKept: 'No estimate kept in this room yet.',
  kept: '{n} estimates kept. Open the Jira board, then click here to write them.',
  backToBoard: 'Open the Jira board',
  toWrite: 'Estimates to write in Jira:',
  field: 'Points field:',
  noField: 'This Jira site has no number field to hold the points.',
  chooseField: 'Choose the field that holds the points',
  confirm: 'Write {n} estimates',
  forget: 'Forget these estimates',
  leftOut: 'not a number, left out',
  written: 'written',
  notWritten: 'refused by Jira ({n})',
  otherBoard: 'This room was opened from another Jira board. Open that board to write its estimates.',
  unreadable: 'The room page could not be read. Reload it, then click again.',
};

/** @type {Words} */
const fr = {
  elsewhere: 'Ouvrez un sprint ou un backlog Jira, puis cliquez ici.',
  reading: 'Lecture du tableau',
  refused: 'Jira n’a pas donné les tickets. Connectez-vous à Jira, puis cliquez de nouveau.',
  noTicket: 'Aucun ticket à estimer sur ce tableau.',
  open: 'Ouvrir une salle avec {n} tickets',
  noKept: 'Aucune estimation gardée dans cette salle pour l’instant.',
  kept: '{n} estimations gardées. Ouvrez le tableau Jira, puis cliquez ici pour les écrire.',
  backToBoard: 'Ouvrir le tableau Jira',
  toWrite: 'Estimations à écrire dans Jira :',
  field: 'Champ des points :',
  noField: 'Ce site Jira n’a aucun champ numérique pour les points.',
  chooseField: 'Choisissez le champ qui porte les points',
  confirm: 'Écrire {n} estimations',
  forget: 'Oublier ces estimations',
  leftOut: 'pas un nombre, laissée de côté',
  written: 'écrite',
  notWritten: 'refusée par Jira ({n})',
  otherBoard: 'Cette salle a été ouverte depuis un autre tableau Jira. Ouvrez ce tableau pour y écrire ses estimations.',
  unreadable: 'La page de la salle n’a pas pu être lue. Rechargez-la, puis cliquez de nouveau.',
};

/** @type {Words} */
const es = {
  elsewhere: 'Abra un sprint o un backlog de Jira y haga clic aquí.',
  reading: 'Leyendo el tablero',
  refused: 'Jira no ha dado los tickets. Inicie sesión en Jira y haga clic de nuevo.',
  noTicket: 'Ningún ticket por estimar en este tablero.',
  open: 'Abrir una sala con {n} tickets',
  noKept: 'Ninguna estimación guardada en esta sala por ahora.',
  kept: '{n} estimaciones guardadas. Abra el tablero de Jira y haga clic aquí para escribirlas.',
  backToBoard: 'Abrir el tablero de Jira',
  toWrite: 'Estimaciones por escribir en Jira:',
  field: 'Campo de puntos:',
  noField: 'Este sitio de Jira no tiene ningún campo numérico para los puntos.',
  chooseField: 'Elija el campo que guarda los puntos',
  confirm: 'Escribir {n} estimaciones',
  forget: 'Olvidar estas estimaciones',
  leftOut: 'no es un número, se deja fuera',
  written: 'escrita',
  notWritten: 'rechazada por Jira ({n})',
  otherBoard: 'Esta sala se abrió desde otro tablero de Jira. Abra ese tablero para escribir sus estimaciones.',
  unreadable: 'No se pudo leer la página de la sala. Recárguela y haga clic de nuevo.',
};

/** @type {Words} */
const de = {
  elsewhere: 'Öffnen Sie einen Jira-Sprint oder ein Backlog und klicken Sie dann hier.',
  reading: 'Board wird gelesen',
  refused: 'Jira hat die Tickets nicht geliefert. Melden Sie sich bei Jira an und klicken Sie erneut.',
  noTicket: 'Kein Ticket zu schätzen auf diesem Board.',
  open: 'Raum mit {n} Tickets öffnen',
  noKept: 'In diesem Raum ist noch keine Schätzung gespeichert.',
  kept: '{n} Schätzungen gespeichert. Öffnen Sie das Jira-Board und klicken Sie dann hier, um sie zu schreiben.',
  backToBoard: 'Jira-Board öffnen',
  toWrite: 'Schätzungen für Jira:',
  field: 'Punktefeld:',
  noField: 'Diese Jira-Site hat kein Zahlenfeld für die Punkte.',
  chooseField: 'Wählen Sie das Feld für die Punkte',
  confirm: '{n} Schätzungen schreiben',
  forget: 'Diese Schätzungen vergessen',
  leftOut: 'keine Zahl, ausgelassen',
  written: 'geschrieben',
  notWritten: 'von Jira abgelehnt ({n})',
  otherBoard: 'Dieser Raum wurde von einem anderen Jira-Board geöffnet. Öffnen Sie dieses Board, um seine Schätzungen zu schreiben.',
  unreadable: 'Die Seite des Raums konnte nicht gelesen werden. Laden Sie sie neu und klicken Sie erneut.',
};

/** @type {Words} */
const pt = {
  elsewhere: 'Abra um sprint ou um backlog do Jira e clique aqui.',
  reading: 'A ler o quadro',
  refused: 'O Jira não deu os tickets. Inicie sessão no Jira e clique de novo.',
  noTicket: 'Nenhum ticket por estimar neste quadro.',
  open: 'Abrir uma sala com {n} tickets',
  noKept: 'Nenhuma estimativa guardada nesta sala por enquanto.',
  kept: '{n} estimativas guardadas. Abra o quadro do Jira e clique aqui para as escrever.',
  backToBoard: 'Abrir o quadro do Jira',
  toWrite: 'Estimativas a escrever no Jira:',
  field: 'Campo dos pontos:',
  noField: 'Este site do Jira não tem nenhum campo numérico para os pontos.',
  chooseField: 'Escolha o campo que guarda os pontos',
  confirm: 'Escrever {n} estimativas',
  forget: 'Esquecer estas estimativas',
  leftOut: 'não é um número, fica de fora',
  written: 'escrita',
  notWritten: 'recusada pelo Jira ({n})',
  otherBoard: 'Esta sala foi aberta a partir de outro quadro do Jira. Abra esse quadro para escrever as suas estimativas.',
  unreadable: 'Não foi possível ler a página da sala. Recarregue-a e clique de novo.',
};

export const WORDS = { en, fr, es, de, pt };

/**
 * The words of the browser's language, English when it is none of the five.
 * @param {string} language as `navigator.language` gives it
 * @returns {Words}
 */
export function wordsOf(language) {
  const code = language.slice(0, 2).toLowerCase();
  return code in WORDS ? WORDS[/** @type {keyof typeof WORDS} */ (code)] : en;
}

/** @param {string} sentence @param {number} n */
export const counted = (sentence, n) => sentence.replace('{n}', String(n));
