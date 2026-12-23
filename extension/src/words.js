/**
 * What the popup says, in the five languages of PokerAgile. `{n}` is a count, `{site}` the tracker.
 * @typedef {typeof en} Words
 */

const en = {
  elsewhere: 'Open a Jira sprint or backlog, a view of a GitHub Project, or a Linear cycle or backlog, then click here.',
  reading: 'Reading the board',
  refused: '{site} did not give the tickets. Sign in to {site}, then click again.',
  refusedLinear: 'Linear did not give the issues of this workspace. Sign in to this workspace, then click again.',
  scale: 'Linear moves a number outside the scale of the team to the nearest one.',
  noTicket: 'No ticket to estimate on this board.',
  open: 'Open a room with {n} tickets',
  noKept: 'No estimate kept in this room yet.',
  kept: '{n} estimates kept. Open the {site} board, then click here to write them.',
  backToBoard: 'Open the {site} board',
  toWrite: 'Estimates to write in {site}:',
  field: 'Points field:',
  noField: 'This Jira site has no number field to hold the points.',
  noFieldGitHub: 'This GitHub Project has no number field to hold the points. Add one, then click again.',
  estimatesOff: 'This Linear team does not use estimates. Turn them on in the team settings, then click again.',
  chooseField: 'Choose the field that holds the points',
  confirm: 'Write {n} estimates',
  forget: 'Forget these estimates',
  leftOut: 'not a number, left out',
  notHeld: 'Linear holds whole numbers up to 64, left out',
  written: 'written',
  rounded: 'Linear kept {n}',
  notWritten: 'refused by {site} ({n})',
  otherBoard: 'This room was opened from another {site} board. Open that board to write its estimates.',
  unreadable: 'The room page could not be read. Reload it, then click again.',
};

/** @type {Words} */
const fr = {
  elsewhere: 'Ouvrez un sprint ou un backlog Jira, une vue d’un Project GitHub, ou un cycle ou un backlog Linear, puis cliquez ici.',
  reading: 'Lecture du tableau',
  refused: '{site} n’a pas donné les tickets. Connectez-vous à {site}, puis cliquez de nouveau.',
  refusedLinear: 'Linear n’a pas donné les tickets de cet espace. Connectez-vous à cet espace, puis cliquez de nouveau.',
  scale: 'Linear ramène un nombre hors de l’échelle de l’équipe au plus proche.',
  noTicket: 'Aucun ticket à estimer sur ce tableau.',
  open: 'Ouvrir une salle avec {n} tickets',
  noKept: 'Aucune estimation gardée dans cette salle pour l’instant.',
  kept: '{n} estimations gardées. Ouvrez le tableau {site}, puis cliquez ici pour les écrire.',
  backToBoard: 'Ouvrir le tableau {site}',
  toWrite: 'Estimations à écrire dans {site} :',
  field: 'Champ des points :',
  noField: 'Ce site Jira n’a aucun champ numérique pour les points.',
  noFieldGitHub: 'Ce Project GitHub n’a aucun champ numérique pour les points. Ajoutez-en un, puis cliquez de nouveau.',
  estimatesOff: 'Cette équipe Linear n’utilise pas les estimations. Activez-les dans les réglages de l’équipe, puis cliquez de nouveau.',
  chooseField: 'Choisissez le champ qui porte les points',
  confirm: 'Écrire {n} estimations',
  forget: 'Oublier ces estimations',
  leftOut: 'pas un nombre, laissée de côté',
  notHeld: 'Linear garde des entiers jusqu’à 64, laissée de côté',
  written: 'écrite',
  rounded: 'Linear a gardé {n}',
  notWritten: 'refusée par {site} ({n})',
  otherBoard: 'Cette salle a été ouverte depuis un autre tableau {site}. Ouvrez ce tableau pour y écrire ses estimations.',
  unreadable: 'La page de la salle n’a pas pu être lue. Rechargez-la, puis cliquez de nouveau.',
};

/** @type {Words} */
const es = {
  elsewhere: 'Abra un sprint o un backlog de Jira, una vista de un Project de GitHub, o un ciclo o un backlog de Linear, y haga clic aquí.',
  reading: 'Leyendo el tablero',
  refused: '{site} no ha dado los tickets. Inicie sesión en {site} y haga clic de nuevo.',
  refusedLinear: 'Linear no ha dado los tickets de este espacio. Inicie sesión en este espacio y haga clic de nuevo.',
  scale: 'Linear lleva un número fuera de la escala del equipo al más cercano.',
  noTicket: 'Ningún ticket por estimar en este tablero.',
  open: 'Abrir una sala con {n} tickets',
  noKept: 'Ninguna estimación guardada en esta sala por ahora.',
  kept: '{n} estimaciones guardadas. Abra el tablero de {site} y haga clic aquí para escribirlas.',
  backToBoard: 'Abrir el tablero de {site}',
  toWrite: 'Estimaciones por escribir en {site}:',
  field: 'Campo de puntos:',
  noField: 'Este sitio de Jira no tiene ningún campo numérico para los puntos.',
  noFieldGitHub: 'Este Project de GitHub no tiene ningún campo numérico para los puntos. Añada uno y haga clic de nuevo.',
  estimatesOff: 'Este equipo de Linear no usa estimaciones. Actívelas en los ajustes del equipo y haga clic de nuevo.',
  chooseField: 'Elija el campo que guarda los puntos',
  confirm: 'Escribir {n} estimaciones',
  forget: 'Olvidar estas estimaciones',
  leftOut: 'no es un número, se deja fuera',
  notHeld: 'Linear guarda enteros hasta 64, se deja fuera',
  written: 'escrita',
  rounded: 'Linear ha guardado {n}',
  notWritten: 'rechazada por {site} ({n})',
  otherBoard: 'Esta sala se abrió desde otro tablero de {site}. Abra ese tablero para escribir sus estimaciones.',
  unreadable: 'No se pudo leer la página de la sala. Recárguela y haga clic de nuevo.',
};

/** @type {Words} */
const de = {
  elsewhere: 'Öffnen Sie einen Jira-Sprint, einen Linear-Zyklus, ein Backlog oder eine Ansicht eines GitHub Projects und klicken Sie dann hier.',
  reading: 'Board wird gelesen',
  refused: '{site} hat die Tickets nicht geliefert. Melden Sie sich bei {site} an und klicken Sie erneut.',
  refusedLinear: 'Linear hat die Tickets dieses Workspace nicht geliefert. Melden Sie sich bei diesem Workspace an und klicken Sie erneut.',
  scale: 'Linear setzt eine Zahl außerhalb der Skala des Teams auf den nächsten Wert.',
  noTicket: 'Kein Ticket zu schätzen auf diesem Board.',
  open: 'Raum mit {n} Tickets öffnen',
  noKept: 'In diesem Raum ist noch keine Schätzung gespeichert.',
  kept: '{n} Schätzungen gespeichert. Öffnen Sie das {site}-Board und klicken Sie dann hier, um sie zu schreiben.',
  backToBoard: '{site}-Board öffnen',
  toWrite: 'Schätzungen für {site}:',
  field: 'Punktefeld:',
  noField: 'Diese Jira-Site hat kein Zahlenfeld für die Punkte.',
  noFieldGitHub: 'Dieses GitHub Project hat kein Zahlenfeld für die Punkte. Legen Sie eines an und klicken Sie erneut.',
  estimatesOff: 'Dieses Linear-Team nutzt keine Schätzungen. Schalten Sie sie in den Team-Einstellungen ein und klicken Sie erneut.',
  chooseField: 'Wählen Sie das Feld für die Punkte',
  confirm: '{n} Schätzungen schreiben',
  forget: 'Diese Schätzungen vergessen',
  leftOut: 'keine Zahl, ausgelassen',
  notHeld: 'Linear speichert ganze Zahlen bis 64, ausgelassen',
  written: 'geschrieben',
  rounded: 'Linear hat {n} gespeichert',
  notWritten: 'von {site} abgelehnt ({n})',
  otherBoard: 'Dieser Raum wurde von einem anderen {site}-Board geöffnet. Öffnen Sie dieses Board, um seine Schätzungen zu schreiben.',
  unreadable: 'Die Seite des Raums konnte nicht gelesen werden. Laden Sie sie neu und klicken Sie erneut.',
};

/** @type {Words} */
const pt = {
  elsewhere: 'Abra um sprint ou um backlog do Jira, uma vista de um Project do GitHub, ou um ciclo ou um backlog do Linear, e clique aqui.',
  reading: 'A ler o quadro',
  refused: 'O {site} não deu os tickets. Inicie sessão no {site} e clique de novo.',
  refusedLinear: 'O Linear não deu os tickets deste espaço. Inicie sessão neste espaço e clique de novo.',
  scale: 'O Linear leva um número fora da escala da equipa para o mais próximo.',
  noTicket: 'Nenhum ticket por estimar neste quadro.',
  open: 'Abrir uma sala com {n} tickets',
  noKept: 'Nenhuma estimativa guardada nesta sala por enquanto.',
  kept: '{n} estimativas guardadas. Abra o quadro do {site} e clique aqui para as escrever.',
  backToBoard: 'Abrir o quadro do {site}',
  toWrite: 'Estimativas a escrever no {site}:',
  field: 'Campo dos pontos:',
  noField: 'Este site do Jira não tem nenhum campo numérico para os pontos.',
  noFieldGitHub: 'Este Project do GitHub não tem nenhum campo numérico para os pontos. Adicione um e clique de novo.',
  estimatesOff: 'Esta equipa do Linear não usa estimativas. Ative-as nas definições da equipa e clique de novo.',
  chooseField: 'Escolha o campo que guarda os pontos',
  confirm: 'Escrever {n} estimativas',
  forget: 'Esquecer estas estimativas',
  leftOut: 'não é um número, fica de fora',
  notHeld: 'o Linear guarda inteiros até 64, fica de fora',
  written: 'escrita',
  rounded: 'O Linear guardou {n}',
  notWritten: 'recusada pelo {site} ({n})',
  otherBoard: 'Esta sala foi aberta a partir de outro quadro do {site}. Abra esse quadro para escrever as suas estimativas.',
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

/** The sentence with the name of the tracker in place. @param {string} sentence @param {string} site */
export const named = (sentence, site) => sentence.replaceAll('{site}', site);

/** @param {string} sentence @param {number} n */
export const counted = (sentence, n) => sentence.replace('{n}', String(n));
