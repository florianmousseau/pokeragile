<svelte:head>
  <title>Kanban vs Scrum&nbsp;: différences, tableau comparatif et comment choisir | PokerAgile</title>
  <meta name="description" content="Kanban vs Scrum&nbsp;: sprints et rôles d'un côté, travail en cours contrôlé et 4 mesures de flux de l'autre. Tableau comparatif, exemple chiffré et choix." />
  <link rel="canonical" href="https://pokeragile.com/fr/kanban-vs-scrum" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/kanban-vs-scrum" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Kanban vs Scrum : différences, tableau comparatif et comment choisir',
    url: 'https://pokeragile.com/fr/kanban-vs-scrum',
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
        name: 'D\'où vient Kanban ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le Kanban Guide le fait remonter au système de production de Toyota et aux travaux de Taiichi Ohno et de W. Edwards Deming. Les pratiques actuelles, pour le travail intellectuel, sont surtout nées dans une équipe de la société Corbis en 2006.' },
      },
      {
        '@type': 'Question',
        name: 'Un tableau à colonnes suffit-il pour faire du Kanban ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Non. Le Kanban Guide demande aussi de contrôler le travail en cours, de suivre les quatre mesures de flux et d\'afficher une SLE. Sans ce contrôle, le tableau reste une liste de tâches rangées en colonnes.' },
      },
    ],
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/planning-poker" class="back-link">Guide du poker planning</a>

    <h1>Kanban vs Scrum&nbsp;: différences, tableau comparatif et comment choisir</h1>

    <p class="lead">
      Scrum organise le travail en sprints, des cycles d'un mois au plus, avec trois responsabilités et cinq événements. Kanban fonctionne sans sprint ni rôle, en contrôlant le travail en cours et en mesurant le temps que chaque demande met à traverser le tableau.
    </p>

    <h2>Kanban optimise un flux, selon le Kanban Guide de mai 2025</h2>
    <p>Le <a href="https://kanbanguides.org/english/" rel="noopener noreferrer">Kanban Guide</a>, mis à jour en mai 2025, se veut la référence commune de Kanban. Le <a href="https://scrumguides.org/scrum-guide.html" rel="noopener noreferrer">Guide Scrum 2020</a> tient cette place pour <a href="/fr/scrum">Scrum</a>.</p>
    <p>Le Kanban Guide définit Kanban comme une stratégie pour optimiser le flux de valeur à travers un processus. Il lui donne trois pratiques, qui sont définir et visualiser le flux de travail, gérer activement les éléments qui s'y trouvent, puis améliorer ce flux.</p>
    <p>L'équipe écrit d'abord sa définition du flux de travail (Definition of Workflow). Elle y fixe ses éléments de travail, les points de départ et de fin, les états traversés et les règles de passage. Elle y ajoute le contrôle du travail en cours et le délai attendu, expliqués plus bas. Le tableau Kanban, avec ses colonnes, affiche cette définition.</p>
    <p>Le Kanban Guide ne nomme aucun rôle, ne prévoit aucun sprint et n'impose aucune réunion.</p>

    <h2>Kanban contrôle le travail en cours et annonce un délai, la SLE</h2>
    <p>Le travail en cours (WIP, pour work in progress) réunit les éléments commencés et pas encore terminés. Le Kanban Guide oblige l'équipe à contrôler explicitement leur nombre. L'édition 2025 laisse la forme libre, et l'usage pose une limite chiffrée sur chaque colonne.</p>
    <p>Ce contrôle crée un système tiré. Un développeur commence un élément seulement quand une place se libère.</p>
    <p>La SLE (service level expectation, le niveau de service attendu) prévoit le temps qu'un élément met du départ à la fin. Elle associe une durée et une probabilité. Le Kanban Guide donne cet exemple&nbsp;: 85&nbsp;% des éléments terminés en huit jours ou moins.</p>

    <h2>Quatre mesures de flux sont obligatoires en Kanban, aucune en Scrum</h2>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Mesure</th><th>Nom anglais</th><th>Définition du Kanban Guide</th></tr></thead>
      <tbody>
        <tr><td>Travail en cours</td><td>WIP</td><td>Le nombre d'éléments commencés et non terminés</td></tr>
        <tr><td>Débit</td><td>Throughput</td><td>Le nombre d'éléments terminés par unité de temps</td></tr>
        <tr><td>Âge d'un élément</td><td>Work item age</td><td>Le temps écoulé depuis que l'élément a commencé</td></tr>
        <tr><td>Temps de cycle</td><td>Cycle time</td><td>Le temps écoulé entre le début et la fin d'un élément</td></tr>
      </tbody>
    </table>
    </div>
    <p>Le Guide Scrum n'impose aucun indicateur. La <a href="/fr/velocite">vélocité</a>, le nombre de points qu'une équipe termine par sprint, vient de l'usage.</p>

    <h2>Tableau comparatif&nbsp;: Scrum fixe un rythme, Kanban contrôle le travail en cours</h2>
    <p>En Scrum, le Product Owner ordonne le travail, le Scrum Master veille à l'application de Scrum et les Developers réalisent le produit. L'Objectif de Sprint est le but unique du sprint.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th></th><th>Scrum</th><th>Kanban</th></tr></thead>
      <tbody>
        <tr><td>Texte de référence</td><td>Guide Scrum 2020</td><td>Kanban Guide, mai 2025</td></tr>
        <tr><td>Nature</td><td>Un cadre de travail</td><td>Une stratégie pour optimiser un flux</td></tr>
        <tr><td>Rythme</td><td>Des sprints de durée fixe, un mois au plus</td><td>Un flux continu, sans sprint</td></tr>
        <tr><td>Responsabilités</td><td>Product Owner, Scrum Master, Developers</td><td>Aucun rôle nommé</td></tr>
        <tr><td>Réunions</td><td>Quatre réunions dans chaque sprint&nbsp;: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective</td><td>Aucune imposée</td></tr>
        <tr><td>Quantité de travail</td><td>Ce que les Developers choisissent au début du sprint</td><td>Un contrôle explicite du travail en cours</td></tr>
        <tr><td>Mesures</td><td>Aucune imposée</td><td>Quatre obligatoires</td></tr>
        <tr><td>Ce que l'équipe annonce</td><td>L'Objectif de Sprint, engagement des Developers</td><td>La SLE, une durée et une probabilité</td></tr>
        <tr><td>Nouvelle priorité</td><td>Négociée avec le Product Owner, sans menacer l'Objectif de Sprint</td><td>Acceptée dès qu'une place se libère</td></tr>
      </tbody>
    </table>
    </div>

    <h2>La même équipe de 4 développeurs, en Scrum puis en Kanban</h2>
    <p>Exemple&nbsp;: une boutique de vélos en ligne. Claire est Product Owner (responsable du produit) et ordonne les demandes. Alice, Bob, Chloé et David développent.</p>
    <p>En Scrum, l'équipe travaille en sprints de 2 semaines. Au <a href="/fr/sprint-planning">Sprint Planning</a>, la réunion qui ouvre le sprint, elle retient 24 points de demandes, sa vélocité moyenne. Au jour 4, un bug bloque le paiement par carte, et sa correction vaut 5 points.</p>
    <p>Les développeurs renégocient le contenu du sprint avec Claire, comme le Guide Scrum le prévoit. Ils prennent le bug et rendent l'export des commandes, qui vaut 5 points aussi. Le sprint reste à 24 - 5 + 5 = 24 points, et son objectif tient.</p>
    <p>En Kanban, la même équipe range ses demandes en quatre colonnes&nbsp;: À faire, En cours, Relecture, Terminé. Elle limite En cours à 4 éléments et Relecture à 2.</p>
    <p>Sur les 4 dernières semaines, elle a terminé 16 éléments. Son débit est de 16 / 4 = 4 éléments par semaine. 14 de ces 16 éléments ont mis 6 jours ouvrés ou moins, soit 14 / 16 = 87,5&nbsp;%. L'équipe affiche donc une SLE de 6 jours ouvrés ou moins pour 85&nbsp;% des éléments.</p>
    <p>Le jour du bug, Claire le place en haut de la colonne À faire. En cours compte 4 éléments et Relecture 2, les deux colonnes sont pleines. Bob vient de finir son code. Il relit un des deux éléments en attente au lieu d'en commencer un nouveau.</p>
    <p>L'élément relu passe dans Terminé, celui de Bob entre en Relecture, et En cours descend à 3. Bob prend alors le bug. L'équipe n'a rien renégocié, et le bug a attendu une place.</p>

    <h2>Scrum convient à un produit en construction, Kanban à des demandes imprévisibles</h2>
    <p>Aucun des deux guides ne compare les deux approches. Les repères qui suivent viennent de l'usage.</p>
    <p>Scrum convient quand l'équipe construit un produit vers un objectif et peut prévoir son travail sur 2 semaines. Ses événements donnent un rendez-vous régulier aux clients et à la direction.</p>
    <p>Kanban convient quand les demandes arrivent sans prévenir, comme au support ou en maintenance. Il convient aussi quand la priorité change en cours de semaine. Il s'ajoute à l'organisation en place, sans créer de responsabilité nouvelle.</p>
    <p>Dans l'exemple, la boutique garde Scrum pour son équipe de développement. Elle passerait en Kanban si les bugs urgents occupaient plus de place que les demandes prévues.</p>

    <h2>Les deux guides permettent le mélange</h2>
    <p>Le Kanban Guide écrit que Kanban peut et devrait compléter d'autres approches. Le Guide Scrum, dans sa traduction française, décrit Scrum comme «&nbsp;un conteneur pour d'autres techniques, méthodologies et pratiques&nbsp;». L'usage appelle Scrumban ce mélange de Scrum et de Kanban.</p>
    <p>L'équipe de Claire peut donc garder ses sprints et ses cinq événements, limiter En cours à 4 et suivre son temps de cycle. Elle reste en Scrum. Si elle supprime les sprints ou une responsabilité, le Guide Scrum prévient que le résultat ne sera plus du Scrum.</p>
    <p>Le mélange touche aussi l'estimation. Une équipe Scrum estime souvent ses demandes en <a href="/fr/story-points">story points</a>, une unité de taille, lors d'un <a href="/fr/planning-poker">poker planning</a>, où chacun vote en secret avec une carte. Ces deux pratiques viennent de l'usage. Le Kanban Guide ne demande aucune estimation, et son débit compte des éléments.</p>
    <p>Aucun des deux guides n'emploie le mot «&nbsp;agile&nbsp;». L'usage range pourtant Scrum et Kanban parmi les approches de la <a href="/fr/methode-agile">méthode agile</a>.</p>

    <h2>Questions fréquentes</h2>
    <h3>D'où vient Kanban&nbsp;?</h3>
    <p>Le Kanban Guide le fait remonter au système de production de Toyota et aux travaux de Taiichi Ohno et de W. Edwards Deming. Les pratiques actuelles, pour le travail intellectuel, sont surtout nées dans une équipe de la société Corbis en 2006.</p>
    <h3>Un tableau à colonnes suffit-il pour faire du Kanban&nbsp;?</h3>
    <p>Non. Le Kanban Guide demande aussi de contrôler le travail en cours, de suivre les quatre mesures de flux et d'afficher une SLE. Sans ce contrôle, le tableau reste une liste de tâches rangées en colonnes.</p>

    <div class="cta">
      <a href="/fr" class="btn">Créer une salle</a>
    </div>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker">le guide du poker planning</a>,
      <a href="/fr/scrum">Scrum</a>,
      <a href="/fr/methode-agile">la méthode agile</a>,
      <a href="/fr/daily-scrum">le Daily Scrum</a>,
      <a href="/fr/scrum-master">le Scrum Master</a>,
      <a href="/fr/velocite">la vélocité</a>.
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

  p { line-height: 1.7; }

  .lead { font-size: 1.05rem; color: var(--color-text-muted); }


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
