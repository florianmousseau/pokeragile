<svelte:head>
  <title>Planning poker (poker planning)&nbsp;: déroulement, cartes et règles | PokerAgile</title>
  <meta name="description" content="Planning poker, ou poker planning&nbsp;: qui participe, les cartes, le déroulement en 5 étapes, que faire quand les votes s'écartent, la durée, à distance." />
  <link rel="canonical" href="https://pokeragile.com/fr/planning-poker" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/planning-poker" />
  <link rel="alternate" hreflang="en" href="https://pokeragile.com/planning-poker" />
  <link rel="alternate" hreflang="es" href="https://pokeragile.com/es/planning-poker" />
  <link rel="alternate" hreflang="de" href="https://pokeragile.com/de/planning-poker" />
  <link rel="alternate" hreflang="pt" href="https://pokeragile.com/pt/planning-poker" />
  <link rel="alternate" hreflang="x-default" href="https://pokeragile.com/planning-poker" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Planning poker (poker planning) : déroulement, cartes et règles',
    url: 'https://pokeragile.com/fr/planning-poker',
    inLanguage: 'fr',
    description: 'Planning poker, ou poker planning : qui participe, les cartes, le déroulement en 5 étapes, que faire quand les votes s\'écartent, la durée, à distance.',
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
        name: 'Le planning poker fait-il partie de Scrum ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Non. Le Guide Scrum 2020 ne cite ni le planning poker, ni les story points, ni les user stories. Ce sont des usages d\'équipe. Le Guide confie la taille des éléments aux développeurs qui feront le travail et n\'impose aucune technique.' },
      },
      {
        '@type': 'Question',
        name: 'Combien de personnes peuvent voter dans une même séance ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le Guide Scrum 2020 décrit une équipe Scrum de dix personnes au plus, en général. Une salle PokerAgile compte jusqu\'à 50 places.' },
      },
      {
        '@type': 'Question',
        name: 'Que faire d\'une story estimée à 21 points ?',
        acceptedAnswer: { '@type': 'Answer', text: 'L\'usage est de la découper en stories plus petites avant de la prendre dans un sprint. La page sur la user story montre un découpage en trois stories.' },
      },
    ],
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/a-propos" class="back-link">À propos</a>

    <h1>Planning poker&nbsp;: organiser une séance</h1>

    <p>
      Le planning poker, que beaucoup d'équipes francophones appellent poker planning, est une technique d'estimation en équipe. Chacun choisit en secret une carte pour la taille d'une user story, un besoin décrit du point de vue de l'utilisateur. Toutes les cartes sont ensuite retournées en même temps.
    </p>

    <div class="cta">
      <a href="/fr" class="btn">Créer une session gratuite</a>
    </div>

    <nav aria-label="Sommaire">
      <p>Sommaire</p>
      <ul>
        <li><a href="#nom">Planning poker ou poker planning</a></li>
        <li><a href="#participants">Qui participe et qui vote</a></li>
        <li><a href="#cartes">Les cartes</a></li>
        <li><a href="#deroulement">Déroulement en 5 étapes</a></li>
        <li><a href="#revelation">Après la révélation</a></li>
        <li><a href="#duree">Durée d'une séance</a></li>
        <li><a href="#distance">À distance</a></li>
        <li><a href="#asynchrone">En asynchrone</a></li>
        <li><a href="#erreurs">Quatre erreurs</a></li>
        <li><a href="#questions">Questions fréquentes</a></li>
      </ul>
    </nav>

    <h2 id="nom">Planning poker et poker planning désignent la même technique</h2>
    <p>
      James Grenning a décrit la technique en 2002 dans l'article «&nbsp;Planning Poker or How to avoid analysis paralysis while release planning&nbsp;». Mike Cohn l'a fait connaître en 2005 avec son livre «&nbsp;Agile Estimating and Planning&nbsp;». «&nbsp;Planning poker&nbsp;» est donc la forme d'origine. «&nbsp;Poker planning&nbsp;» en est l'inversion, passée dans l'usage francophone, et certains outils disent <a href="/fr/scrum-poker">Scrum poker</a>.
    </p>
    <p>
      C'est une technique d'<a href="/fr/estimation-agile">estimation agile</a> parmi d'autres. Le vote secret sert à faire parler l'équipe. Quand deux cartes s'écartent, leurs auteurs n'ont pas compris la story de la même façon, ou l'un voit un risque que l'autre ignore. Chacun explique alors son choix.
    </p>

    <h2 id="participants">Le Product Owner explique, les développeurs votent, le Scrum Master anime</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Qui</th><th>Ce qu'il fait</th><th>Vote</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><a href="/fr/product-owner">Product Owner</a>, le responsable du produit</td>
            <td>Lit la story et répond aux questions</td>
            <td>Non, dans l'usage courant</td>
          </tr>
          <tr>
            <td>Développeurs, testeurs compris</td>
            <td>Posent leurs questions, choisissent une carte, expliquent leur choix</td>
            <td>Oui, une carte chacun</td>
          </tr>
          <tr>
            <td><a href="/fr/scrum-master">Scrum Master</a>, au service de l'équipe</td>
            <td>Anime, surveille le temps, donne la parole aux cartes extrêmes</td>
            <td>Non, sauf s'il développe aussi</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Ces trois responsabilités sont celles de <a href="/fr/scrum">Scrum</a>, où l'équipe travaille par sprints, des cycles d'un mois au plus. La séance a lieu pendant l'affinage du backlog (<a href="/fr/backlog-refinement">backlog refinement</a>). Le backlog est la liste ordonnée de ce qui reste à faire, et l'équipe y prépare les stories à venir. Les estimations sont alors connues avant le <a href="/fr/sprint-planning">sprint planning</a>, la réunion qui ouvre le sprint.
    </p>

    <h2 id="cartes">Les cartes&nbsp;: 1, 2, 3, 5, 8, 13, 21 et «&nbsp;?&nbsp;»</h2>
    <svg class="jeu" viewBox="0 0 371 58" role="img" aria-label="Huit cartes de planning poker côte à côte, marquées 1, 2, 3, 5, 8, 13, 21 et point d'interrogation">
      <rect x="1" y="1" width="40" height="56" rx="5" /><text x="21" y="36">1</text>
      <rect x="48" y="1" width="40" height="56" rx="5" /><text x="68" y="36">2</text>
      <rect x="95" y="1" width="40" height="56" rx="5" /><text x="115" y="36">3</text>
      <rect x="142" y="1" width="40" height="56" rx="5" /><text x="162" y="36">5</text>
      <rect x="189" y="1" width="40" height="56" rx="5" /><text x="209" y="36">8</text>
      <rect x="236" y="1" width="40" height="56" rx="5" /><text x="256" y="36">13</text>
      <rect x="283" y="1" width="40" height="56" rx="5" /><text x="303" y="36">21</text>
      <rect x="330" y="1" width="40" height="56" rx="5" /><text x="350" y="36">?</text>
    </svg>
    <p>
      Ces valeurs viennent de la <a href="/fr/fibonacci">suite de Fibonacci</a>, où chaque nombre est la somme des deux précédents. L'écart entre deux cartes grandit avec la taille&nbsp;: 1 entre 2 et 3, 8 entre 13 et 21. Chaque carte vaut un nombre de points, une unité de taille relative propre à l'équipe. L'équipe choisit donc un ordre de grandeur, sans débattre entre 18 et 19. La carte «&nbsp;?&nbsp;» veut dire «&nbsp;je ne sais pas estimer cette story&nbsp;».
    </p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Séquence</th><th>Valeurs</th><th>Usage courant</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Fibonacci</td>
            <td>1, 2, 3, 5, 8, 13, 21,&nbsp;?</td>
            <td>Stories du backlog, estimées en points</td>
          </tr>
          <tr>
            <td>Fibonacci modifiée</td>
            <td>0, 1/2, 1, 2, 3, 5, 8, 13, 20, 40, 100,&nbsp;?</td>
            <td>Backlog qui mêle de très petites tâches et de gros éléments</td>
          </tr>
          <tr>
            <td><a href="/fr/t-shirt-sizing">T-shirt</a></td>
            <td>XS, S, M, L, XL, XXL,&nbsp;?</td>
            <td>Tri grossier d'un backlog ou d'une feuille de route</td>
          </tr>
          <tr>
            <td>Puissances de 2</td>
            <td>1, 2, 4, 8, 16, 32, 64,&nbsp;?</td>
            <td>Équipes qui raisonnent par doublement</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      PokerAgile propose trois de ces jeux, Fibonacci, T-shirt et puissances de 2. Une autre suite, comme la Fibonacci modifiée, se saisit à la main dans le champ des cartes, avec une virgule entre deux valeurs. Sur l'échelle de Fibonacci, un 21 signale une story à découper.
    </p>

    <h2 id="deroulement">Déroulement d'une séance de planning poker en 5 étapes</h2>
    <p>
      Une seule fois, avant la séance, l'équipe choisit une story déjà livrée, connue de tous, et lui donne une valeur, par exemple 3. Les autres s'y comparent&nbsp;: plus petite, équivalente ou plus grosse. La page sur les <a href="/fr/story-points">story points</a>, le nom anglais de ces points, détaille ce calibrage. Les étapes 1 à 5 se répètent ensuite pour chaque story.
    </p>
    <h3>1. Le Product Owner lit la story</h3>
    <p>
      Il lit la story à estimer et ses critères d'acceptation, les conditions qui la disent terminée.
    </p>
    <h3>2. Les développeurs posent leurs questions</h3>
    <p>
      Ils demandent ce que la story contient et ce qu'elle laisse de côté, et le Product Owner répond. Personne n'annonce de chiffre à ce stade.
    </p>
    <h3>3. Chacun choisit une carte en secret</h3>
    <p>
      Chaque développeur choisit sa carte seul et la pose face cachée. Dans un outil en ligne, la salle montre qui a voté et cache la carte.
    </p>
    <h3>4. Tous retournent leur carte en même temps</h3>
    <p>
      Quand tout le monde a voté, le Scrum Master donne le signal. Aucun vote n'a pu s'aligner sur un chiffre déjà connu.
    </p>
    <h3>5. L'équipe retient une carte ou revote</h3>
    <p>
      Si les cartes sont identiques, l'équipe note la valeur et passe à la story suivante. Sinon, les auteurs des cartes extrêmes expliquent leur choix, puis tout le monde revote. Le tableau qui suit donne la suite selon l'écart.
    </p>

    <h2 id="revelation">Après la révélation, l'écart entre les cartes décide de la suite</h2>
    <p>Les votes de ce tableau sont des exemples, pour trois votants.</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Cartes révélées</th><th>Geste</th><th>Suite</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>5, 5, 5 (identiques)</td>
            <td>L'équipe retient 5</td>
            <td>Story suivante</td>
          </tr>
          <tr>
            <td>3, 5, 5 (voisines)</td>
            <td>La personne qui a voté 3 explique son choix, puis l'équipe revote</td>
            <td>Si les deux cartes voisines restent après deux tours, l'équipe peut retenir la plus haute, ici 5</td>
          </tr>
          <tr>
            <td>2, 5, 13 (éloignées)</td>
            <td>Les auteurs du 2 et du 13 expliquent leur carte, puis l'équipe revote</td>
            <td>Sans accord au bout d'une limite fixée d'avance, par exemple dix minutes, la story retourne au backlog pour être précisée ou découpée</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      L'équipe ne retient pas la moyenne des cartes. Pour 2, 5 et 13, elle vaut 6,67. Aucune carte ne porte ce nombre, et le désaccord entre le 2 et le 13 reste entier.
    </p>

    <h2 id="duree">Hypothèse de calcul&nbsp;: 2 à 5 minutes pour une story votée en un tour</h2>
    <p>
      Ce temps couvre la lecture, les questions et un seul tour de vote. À ce rythme, une heure couvre 12 stories à 5 minutes chacune, ou 30 à 2 minutes. Vingt stories votées en un tour demandent entre 40 minutes et 1 h 40. Une story qui demande un revote prend plus, jusqu'à la limite que l'équipe se fixe, dix minutes dans l'exemple du tableau.
    </p>

    <h2 id="distance">À distance, l'outil cache les votes jusqu'à la révélation</h2>
    <p>
      Autour d'une table, chacun pose sa carte face cachée. En visioconférence, un chiffre dit à voix haute oriente les votes suivants. L'outil en ligne garde donc chaque vote caché jusqu'à la révélation. Trois points se vérifient avant d'en choisir un.
    </p>
    <ul>
      <li>Les votes restent masqués tant que tout le monde n'a pas voté.</li>
      <li>Un participant qui perd sa connexion retrouve la séance.</li>
      <li>L'éditeur dit ce que deviennent les stories une fois la réunion finie.</li>
    </ul>
    <p>
      Le <a href="/fr/comparatif-outils">comparatif des outils</a> passe sept critères en revue. Dans une salle PokerAgile, la carte choisie reste cachée jusqu'à la révélation, et la salle s'efface au plus tard 24 heures après la dernière activité.
    </p>

    <h2 id="asynchrone">En asynchrone, le vote trie les stories et la séance traite les écarts</h2>
    <p>
      Quand les fuseaux horaires ne se recouvrent pas, chacun peut voter de son côté, sur un jour ou deux. L'équipe obtient un chiffre par story, sans la discussion que les écarts déclenchent. Un tour asynchrone peut servir à trier, et une séance courte traite ensuite les seules stories où les cartes s'écartent.
    </p>

    <h2 id="erreurs">Quatre erreurs qui faussent les estimations</h2>
    <ol>
      <li>
        Annoncer un chiffre avant la révélation. Les votes suivants risquent de s'aligner sur lui, surtout s'il vient de la personne la plus expérimentée.
      </li>
      <li>
        Convertir les points en jours. «&nbsp;Un point égale une demi-journée&nbsp;» transforme l'estimation en engagement de délai. Les points comparent les stories entre elles et servent à calculer la <a href="/fr/velocite">vélocité</a>, le total des points terminés par sprint. Le détail est dans <a href="/fr/points-de-complexite">points de complexité ou jours-homme</a>.
      </li>
      <li>
        Forcer l'accord. Un désaccord qui dure signale une story mal comprise ou trop grosse, et une moyenne efface ce signal.
      </li>
      <li>
        Estimer sans les personnes qui feront le travail. Le chiffre d'un sous-groupe engage des absents, qui n'ont pu ni poser leurs questions ni dire leurs risques.
      </li>
    </ol>

    <h2 id="questions">Questions fréquentes</h2>

    <details>
      <summary>Le planning poker fait-il partie de Scrum&nbsp;?</summary>
      <p>Non. Le <a href="https://scrumguides.org/scrum-guide.html" rel="noopener noreferrer">Guide Scrum 2020</a> ne cite ni le planning poker, ni les story points, ni les user stories. Ce sont des usages d'équipe. Le Guide confie la taille des éléments aux développeurs qui feront le travail et n'impose aucune technique.</p>
    </details>

    <details>
      <summary>Combien de personnes peuvent voter dans une même séance&nbsp;?</summary>
      <p>Le Guide Scrum 2020 décrit une équipe Scrum de dix personnes au plus, en général. Une salle PokerAgile compte jusqu'à 50 places.</p>
    </details>

    <details>
      <summary>Que faire d'une story estimée à 21 points&nbsp;?</summary>
      <p>L'usage est de la découper en stories plus petites avant de la prendre dans un sprint. La page sur <a href="/fr/user-story">la user story</a> montre un découpage en trois stories.</p>
    </details>

    <p class="related">
      Par <a href="https://florianmousseau.com">Florian Mousseau</a>. Mis à jour le 23 décembre 2026.
    </p>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker-ia">faire voter une IA</a>,
      <a href="/fr/definition-of-done">la Definition of Done</a>,
      <a href="/fr/poker-planning-rgpd">poker planning et RGPD</a>,
      <a href="/fr/alternatives">les alternatives à la technique</a>.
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

  p, li { line-height: 1.7; }

  ol {
    padding-left: min(1.5rem, 24px);
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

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

  details {
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 0.75rem min(1rem, 16px);
    margin-bottom: 0.5rem;
  }

  details[open] { background: var(--color-surface); }

  summary {
    font-weight: 600;
    cursor: pointer;
    font-size: 0.95rem;
  }

  details p {
    margin: 0.75rem 0 0;
    font-size: 0.9rem;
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

  nav ul {
    margin: 1.25rem 0 0;
    padding-left: min(1.5rem, 24px);
    line-height: 1.7;
  }

  .jeu {
    display: block;
    width: 100%;
    max-width: 480px;
    height: auto;
    margin: 1rem 0;
  }

  .jeu rect {
    fill: var(--color-surface);
    stroke: var(--color-border);
    stroke-width: 1.5;
  }

  .jeu text {
    fill: var(--color-text);
    font-size: 18px;
    font-weight: 700;
    text-anchor: middle;
  }

  .footer {
    padding: 1.5rem 0;
    margin-top: 3rem;
    border-top: 1px solid var(--color-border);
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }
</style>
