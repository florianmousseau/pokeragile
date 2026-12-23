<svelte:head>
  <title>Daily scrum&nbsp;: durée, participants et déroulé de la réunion quotidienne | PokerAgile</title>
  <meta name="description" content="Le daily scrum selon le Guide Scrum 2020&nbsp;: 15 minutes, les développeurs, un plan pour la journée. Un exemple chiffré au jour 6 du sprint et cinq dérives." />
  <link rel="canonical" href="https://pokeragile.com/fr/daily-scrum" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/daily-scrum" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Daily scrum : durée, participants et déroulé de la réunion quotidienne',
    url: 'https://pokeragile.com/fr/daily-scrum',
    inLanguage: 'fr',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    author: { '@type': 'Person', name: 'Florian Mousseau', url: 'https://florianmousseau.com' },
    isPartOf: { '@type': 'WebApplication', name: 'PokerAgile', url: 'https://pokeragile.com' },
  })}<\/script>`}
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'À quelle heure faire le daily scrum ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le Guide Scrum ne fixe aucune heure. Il demande la même heure et le même lieu chaque jour ouvré du sprint, pour réduire la complexité. Beaucoup d\'équipes choisissent le matin, quand tout le monde est arrivé.' },
      },
      {
        '@type': 'Question',
        name: 'Comment tenir un daily scrum à distance ?',
        acceptedAnswer: { '@type': 'Answer', text: 'En visioconférence, à heure fixe, avec le tableau du sprint partagé à l\'écran. Le Guide Scrum ne traite pas du travail à distance, cette pratique vient des équipes. Les 15 minutes restent la limite.' },
      },
    ],
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/planning-poker" class="back-link">Guide du poker planning</a>

    <h1>Daily scrum&nbsp;: durée, participants et déroulé de la réunion quotidienne</h1>

    <p class="lead">
      Le daily scrum est la réunion de 15 minutes que les développeurs tiennent chaque jour ouvré dans <a href="/fr/scrum">Scrum</a>, un cadre de travail en équipe par cycles courts que définit le Guide Scrum. Ils y mesurent leur progression vers l'objectif de sprint et arrêtent le plan de la journée.
    </p>

    <h2>Le daily scrum vérifie la progression vers l'objectif de sprint</h2>
    <p>Un sprint est une période de travail de durée fixe, d'un mois au plus. Le <a href="https://scrumguides.org/scrum-guide.html" rel="noopener noreferrer">Guide Scrum 2020</a> y place une réunion quotidienne, le Daily Scrum. Selon sa traduction française officielle, son but est «&nbsp;d'inspecter la progression vers l'Objectif de Sprint et d'adapter le Sprint Backlog si nécessaire, en ajustant les futurs travaux planifiés&nbsp;».</p>
    <p>Le Sprint Backlog est le plan des développeurs pour le sprint. Il réunit l'objectif, les éléments choisis et les tâches prévues pour les livrer.</p>
    <p>Selon le Guide, le daily scrum améliore la communication, fait apparaître les obstacles et accélère les décisions. Les développeurs gardent le droit d'ajuster leur plan à tout autre moment de la journée.</p>

    <h2>Le daily scrum dure 15 minutes, quelle que soit la longueur du sprint</h2>
    <p>Le Guide fixe 15 minutes, sans exception. Les autres réunions du sprint ont une durée maximale, donnée pour un sprint d'un mois, et sont en général plus courtes dans un sprint plus court. Celle-ci garde ses 15 minutes dans un sprint d'une semaine comme dans un sprint d'un mois.</p>
    <p>Un sujet qui demande plus de temps sort de la réunion. Les personnes concernées se retrouvent juste après. Cet usage reste compatible avec le Guide, qui note que les développeurs se réunissent souvent dans la journée pour des discussions plus détaillées.</p>

    <h2>Le daily scrum appartient aux développeurs</h2>
    <p>Le Guide Scrum réserve le daily scrum aux développeurs de l'équipe. Il appelle ainsi toutes les personnes qui fabriquent le produit, quel que soit leur métier&nbsp;: programmation, test, design.</p>
    <p>Le <a href="/fr/product-owner">Product Owner</a>, responsable de la valeur du produit, y participe comme développeur s'il travaille lui-même sur un élément du Sprint Backlog. La même règle vaut pour le <a href="/fr/scrum-master">Scrum Master</a>, responsable de la bonne application de Scrum. Dans les autres cas, le Guide 2020 ne dit rien de leur présence. L'usage les laisse écouter, sans mener la réunion.</p>
    <p>Le Scrum Master a tout de même une mission ici. Le Guide lui demande de veiller à ce que chaque événement Scrum ait lieu et respecte sa durée limite (timebox).</p>

    <h2>Les trois questions ont quitté le Guide Scrum en 2020</h2>
    <p>Beaucoup d'équipes font un tour de table où chacun répond à trois questions. Elles portent sur le travail de la veille, sur celui du jour et sur les obstacles rencontrés. L'édition 2017 du Guide les proposait en exemple.</p>
    <p>L'édition 2020 les a retirées. Sa note des changements cite «&nbsp;la suppression des questions du Daily Scrum&nbsp;» parmi les passages rendus moins prescriptifs. Le texte actuel dit que les développeurs «&nbsp;peuvent choisir la structure et les techniques qu'ils souhaitent&nbsp;». Il pose deux conditions&nbsp;: la réunion regarde la progression vers l'objectif de sprint, et elle produit un plan pour la prochaine journée de travail.</p>
    <p>Les trois questions restent donc permises. Leur défaut vient de l'usage. Chacun raconte sa journée, et personne ne regarde l'objectif.</p>

    <h2>Lire le tableau de droite à gauche remplace le tour de table</h2>
    <p>Cette technique vient des équipes et ne figure pas dans le Guide. Le tableau du sprint aligne trois colonnes, «&nbsp;À faire&nbsp;», «&nbsp;En cours&nbsp;» et «&nbsp;Terminé&nbsp;». Chaque tâche y est une carte.</p>
    <p>L'équipe commence par la droite. Elle regarde ce qui vient d'arriver dans «&nbsp;Terminé&nbsp;», puis prend les cartes «&nbsp;En cours&nbsp;» une par une et dit ce qui manque pour les finir. La colonne «&nbsp;À faire&nbsp;» passe en dernier. La réunion suit ainsi le travail et pousse à finir une carte avant d'en ouvrir une autre.</p>

    <h2>Exemple&nbsp;: le daily du jour 6 tient en 12 minutes</h2>
    <p>Exemple&nbsp;: l'équipe d'une boutique de vélos en ligne travaille en sprints de 2 semaines, soit 10 jours ouvrés. Alice, Bob, Chloé et David développent, Claire est Product Owner et Hugo est Scrum Master. Leur <a href="/fr/velocite">vélocité</a>, le nombre de points terminés par sprint, tourne autour de 24.</p>
    <p>Bob est en congé du jour 3 au jour 6. Au <a href="/fr/sprint-planning">sprint planning</a>, l'équipe a donc retenu 3 stories, des besoins d'utilisateur à livrer, estimées à 21 points. Le point est une mesure relative de l'effort. Elle a découpé ces stories en 15 tâches. Son objectif de sprint&nbsp;: «&nbsp;Un client paie sa commande par carte et la retrouve dans son historique&nbsp;». Voici le tableau au matin du jour 6, en nombre de tâches.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Story</th><th>Points</th><th>À faire</th><th>En cours</th><th>Terminé</th></tr></thead>
      <tbody>
        <tr><td>Payer par carte chez un nouveau prestataire</td><td>13</td><td>1</td><td>2</td><td>5</td></tr>
        <tr><td>Afficher l'historique des commandes</td><td>3</td><td>0</td><td>0</td><td>3</td></tr>
        <tr><td>Exporter les commandes en CSV (un fichier pour tableur)</td><td>5</td><td>2</td><td>1</td><td>1</td></tr>
        <tr><td>Total</td><td>21</td><td>3</td><td>3</td><td>9</td></tr>
      </tbody>
    </table>
    </div>
    <p>Minutes 0 à 2, la colonne «&nbsp;Terminé&nbsp;». La moitié du sprint est passée et 9 tâches sur 15 sont finies, soit 60&nbsp;%. Une seule story est terminée, celle de l'historique. L'équipe compte donc 3 points sur 21, soit 14&nbsp;%, car une story en cours ne rapporte aucun point.</p>
    <p>Minutes 2 à 7, la colonne «&nbsp;En cours&nbsp;». Alice finit dans la journée l'écran de confirmation du paiement. La veille au soir, David a découvert que le compte de test du prestataire refuse les remboursements, et il a prévenu Hugo aussitôt. Hugo prend l'obstacle et appelle le support du prestataire dans la matinée. David passe en attendant à la dernière tâche à faire du paiement, l'e-mail de reçu.</p>
    <p>Minutes 7 à 11, l'imprévu. Claire a signalé la veille au soir un bug en production&nbsp;: une commande de deux vélos paie deux fois les frais de port. Chloé estime la correction à une demi-journée. L'équipe relit son objectif et constate que l'export CSV n'y contribue pas. Chloé met l'export en pause et corrige le bug avant le soir.</p>
    <p>Minutes 11 à 12, le plan de la journée est dit à voix haute. Il reste à l'équipe 19 jours de présence&nbsp;: 3 personnes au jour 6, puis 4 personnes pendant 4 jours. Bob reprendra l'export à son retour, au jour 7.</p>
    <p>Après le daily, Chloé prévient Claire que l'export pourrait sortir du sprint. Le Guide autorise cette renégociation du périmètre avec le Product Owner, tant qu'elle ne met pas l'objectif de sprint en danger.</p>

    <h2>Cinq dérives allongent le daily scrum ou le vident de son but</h2>
    <ul>
      <li>Le compte rendu au chef. Chacun parle au Scrum Master ou à un manager, et plus à ses collègues.</li>
      <li>La résolution en séance. Deux personnes cherchent la cause d'un bug pendant dix minutes devant les autres. Elles peuvent noter le sujet et le traiter juste après.</li>
      <li>Le dépassement. À 25 minutes au lieu de 15, une équipe de 4 personnes perd 40 minutes par jour, soit 6 h 40 sur un sprint de 10 jours.</li>
      <li>L'estimation en séance. Chiffrer une nouvelle story relève du <a href="/fr/backlog-refinement">backlog refinement</a>, la préparation des éléments à venir, où l'équipe vote au <a href="/fr/planning-poker">poker planning</a>.</li>
      <li>L'obstacle gardé pour le lendemain. Un développeur bloqué à 14 heures le dit à 14 heures.</li>
    </ul>

    <h2>Daily scrum, stand-up et daily meeting désignent presque la même réunion</h2>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Nom</th><th>Où le nom s'emploie</th><th>Ce qu'il désigne</th></tr></thead>
      <tbody>
        <tr><td>Daily Scrum</td><td>Guide Scrum</td><td>15 minutes, entre développeurs, tournées vers l'objectif de sprint</td></tr>
        <tr><td>Stand-up meeting (réunion debout)</td><td>Extreme Programming, une autre <a href="/fr/methode-agile">méthode agile</a></td><td>Un point quotidien tenu debout pour rester court</td></tr>
        <tr><td>Daily meeting, ou daily</td><td>Usage des entreprises</td><td>Tout point quotidien d'équipe, avec ou sans Scrum</td></tr>
        <tr><td>Mêlée quotidienne</td><td>Traduction française d'usage</td><td>Le Daily Scrum</td></tr>
      </tbody>
    </table>
    </div>
    <p>Le Guide Scrum ne demande pas de rester debout. La traduction française officielle du Guide garde le nom anglais «&nbsp;Daily Scrum&nbsp;».</p>

    <h2>Questions fréquentes</h2>
    <h3>À quelle heure faire le daily scrum&nbsp;?</h3>
    <p>Le Guide Scrum ne fixe aucune heure. Il demande la même heure et le même lieu chaque jour ouvré du sprint, pour réduire la complexité. Beaucoup d'équipes choisissent le matin, quand tout le monde est arrivé.</p>
    <h3>Comment tenir un daily scrum à distance&nbsp;?</h3>
    <p>En visioconférence, à heure fixe, avec le tableau du sprint partagé à l'écran. Le Guide Scrum ne traite pas du travail à distance, cette pratique vient des équipes. Les 15 minutes restent la limite.</p>

    <div class="cta">
      <a href="/fr" class="btn">Créer une salle</a>
    </div>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker">le guide du poker planning</a>,
      <a href="/fr/scrum">la méthode Scrum</a>,
      <a href="/fr/sprint-planning">le sprint planning</a>,
      <a href="/fr/scrum-master">le Scrum Master</a>,
      <a href="/fr/backlog-refinement">le backlog refinement</a>,
      <a href="/fr/retrospective">la rétrospective</a>.
    </p>
  </main>

  <footer class="footer">
    <p>
      <a href="https://github.com/florianmousseau/pokeragile" rel="noopener noreferrer">Code source</a>
      | <a href="https://github.com/florianmousseau/pokeragile/blob/main/LICENSE" rel="noopener noreferrer">Licence MIT</a>
      | <a href="/fr/a-propos">À propos</a>
      | <a href="/fr/mentions-legales">Mentions légales</a>
      | <a href="/fr/mentions-legales#confidentialite">Confidentialité</a>
    </p>
  </footer>
</div>

<style>
  .page {
    padding-top: 2rem;
    padding-bottom: 4rem;
    max-width: 48rem;
  }

  .back-link {
    display: inline-block;
    margin-bottom: 2rem;
    font-size: 0.9rem;
  }

  h1 { margin-bottom: 1.5rem; }
  h2 { margin-top: 2rem; margin-bottom: 0.75rem; }
  h3 { margin-top: 1.25rem; margin-bottom: 0.25rem; font-size: 1rem; }

  p, li { line-height: 1.7; }

  .lead { font-size: 1.05rem; color: var(--color-text-muted); }

  ul {
    padding-left: min(1.5rem, 24px);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .table-wrap { overflow-x: auto; }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
    margin: 0.5rem 0;
  }

  th, td {
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--color-border);
    text-align: left;
  }

  th {
    background: var(--color-surface);
    font-weight: 700;
  }

  tr:nth-child(even) td {
    background: var(--color-surface);
  }

  .cta {
    margin-top: 2.5rem;
    text-align: center;
  }

  .btn {
    display: inline-block;
    padding: 0.875rem min(2rem, 32px);
    background: var(--color-primary);
    color: #fff;
    border-radius: var(--radius-lg);
    text-decoration: none;
    font-weight: 700;
    font-size: 1rem;
    transition: opacity 0.15s;
  }

  .btn:hover { opacity: 0.85; }

  .related {
    margin-top: 2.5rem;
    font-size: 0.9rem;
    color: var(--color-text-muted);
  }

  .footer {
    padding: 1.5rem 0;
    margin-top: 3rem;
    border-top: 1px solid var(--color-border);
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }
</style>
