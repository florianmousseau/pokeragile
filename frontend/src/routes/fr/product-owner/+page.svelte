<svelte:head>
  <title>Product Owner&nbsp;: rôle, responsabilités et exemple chiffré en Scrum | PokerAgile</title>
  <meta name="description" content="Le Product Owner selon le Guide Scrum 2020&nbsp;: ce dont il est redevable, ce qu'il délègue, un sprint de Claire, son backlog ordonné et le product manager." />
  <link rel="canonical" href="https://pokeragile.com/fr/product-owner" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/product-owner" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Product Owner : rôle, responsabilités et exemple chiffré',
    url: 'https://pokeragile.com/fr/product-owner',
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
        name: 'Le Product Owner est-il le chef de l\'équipe ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Non. Le Guide Scrum écrit que l\'équipe Scrum ne contient aucune hiérarchie. Le Product Owner décide de l\'ordre du travail, et les développeurs décident seuls de la façon de le réaliser.' },
      },
      {
        '@type': 'Question',
        name: 'Qui peut annuler un sprint ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le Product Owner, et lui seul. Le Guide Scrum prévoit ce cas quand l\'objectif du sprint devient obsolète, par exemple si l\'objectif était de lancer le paiement en trois fois et que la boutique y renonce.' },
      },
    ],
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/planning-poker" class="back-link">Guide du poker planning</a>

    <h1>Product Owner&nbsp;: rôle, responsabilités et exemple chiffré</h1>

    <p class="lead">
      Le Product Owner («&nbsp;propriétaire du produit&nbsp;») est la personne de l'équipe Scrum qui décide quoi construire et dans quel ordre. Le Guide Scrum 2020 le rend redevable de la valeur du produit et de la gestion du Product Backlog, la liste ordonnée du travail à faire.
    </p>

    <h2>Le Product Owner est redevable de la valeur du produit</h2>
    <p><a href="/fr/scrum">Scrum</a> est un cadre de travail où une petite équipe livre un produit par périodes courtes, les sprints. Le <a href="https://scrumguides.org/scrum-guide.html" rel="noopener noreferrer">Guide Scrum 2020</a> y définit trois responsabilités («&nbsp;accountabilities&nbsp;» en anglais)&nbsp;: les développeurs, le Product Owner et le <a href="/fr/scrum-master">Scrum Master</a>, qui aide l'équipe à appliquer Scrum. L'usage parle encore de «&nbsp;rôles&nbsp;», un mot que l'édition 2020 n'emploie plus.</p>
    <p>Selon le Guide, le Product Owner est «&nbsp;redevable de maximiser la valeur du produit résultant du travail de la Scrum Team&nbsp;», l'équipe Scrum. Il répond aussi de la gestion du Product Backlog, que le Guide détaille en quatre points.</p>
    <ul>
      <li>Formuler et communiquer l'Objectif de Produit, la cible à long terme de l'équipe.</li>
      <li>Créer et expliquer clairement les éléments du Product Backlog.</li>
      <li>Ordonner ces éléments.</li>
      <li>S'assurer que chacun peut voir et comprendre le Product Backlog.</li>
    </ul>
    <p>Exemple, suivi dans tout l'article. Claire est Product Owner d'une boutique de vélos en ligne. Alice, Bob, Chloé et David développent le site, par sprints de 2 semaines, soit 10 jours ouvrés.</p>

    <h2>Il peut déléguer le travail, il en reste redevable</h2>
    <p>Le Guide autorise le Product Owner à confier ce travail à d'autres et ajoute&nbsp;: «&nbsp;Quoi qu'il en soit, le Product Owner en demeure redevable.&nbsp;» Être redevable veut dire répondre du résultat, même quand une autre personne a tenu la plume.</p>
    <p>Claire confie à Chloé la rédaction des éléments qui concernent les retours de colis, un sujet que Chloé connaît mieux qu'elle. Ces éléments prennent souvent la forme d'une <a href="/fr/user-story">user story</a>, une phrase qui décrit un besoin du point de vue de l'utilisateur. Le Guide ne cite pas ce format, qui vient de l'usage. Claire relit chaque story et choisit sa place dans le backlog. Si une story se révèle inutile, Claire en répond devant la direction.</p>

    <h2>Le Product Owner est une seule personne</h2>
    <p>Le Guide l'écrit en une phrase&nbsp;: «&nbsp;Le Product Owner est une personne et non un comité.&nbsp;» Il peut représenter les besoins de nombreuses parties prenantes, les personnes que le produit concerne hors de l'équipe. Celui qui veut modifier le Product Backlog doit convaincre le Product Owner.</p>
    <p>Dans la boutique, le responsable du service client demande un suivi de livraison et la directrice commerciale un paiement en trois fois. Aucun des deux n'écrit dans le backlog. Chacun plaide sa demande auprès de Claire, qui tranche. Le Guide ajoute une condition à la réussite du Product Owner&nbsp;: toute l'organisation respecte ses décisions.</p>

    <h2>Son backlog ordonné&nbsp;: 6 stories, 42 points, 24 par sprint</h2>
    <p>Le Guide demande d'ordonner le backlog et ne donne aucune méthode. Il ne parle pas non plus de <a href="/fr/story-points">story points</a>, l'unité d'usage qui mesure la taille d'une story, ni de <a href="/fr/velocite">vélocité</a>, le nombre de points terminés par sprint. L'équipe de Claire termine en moyenne 24 points par sprint.</p>
    <p>Claire a choisi une méthode simple, parmi d'autres. Elle note la valeur de chaque story de 1 à 10, d'après les demandes des clients et les ventes attendues. Les développeurs donnent les points, car le Guide confie la taille à ceux qui feront le travail. Elle divise ensuite la valeur par les points et classe les stories du plus grand résultat au plus petit.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Ordre</th><th>Story</th><th>Valeur</th><th>Points</th><th>Valeur par point</th><th>Cumul des points</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Recevoir une alerte de retour en stock</td><td>6</td><td>3</td><td>2,0</td><td>3</td></tr>
        <tr><td>2</td><td>Suivre sa livraison</td><td>8</td><td>5</td><td>1,6</td><td>8</td></tr>
        <tr><td>3</td><td>Payer en trois fois</td><td>10</td><td>8</td><td>1,25</td><td>16</td></tr>
        <tr><td>4</td><td>Comparer deux vélos</td><td>8</td><td>8</td><td>1,0</td><td>24</td></tr>
        <tr><td>5</td><td>Filtrer par taille de cadre</td><td>4</td><td>5</td><td>0,8</td><td>29</td></tr>
        <tr><td>6</td><td>Laisser un avis avec photo</td><td>4</td><td>13</td><td>0,31</td><td>42</td></tr>
      </tbody>
    </table>
    </div>
    <p>Les quatre premières stories totalisent 24 points, la vélocité de l'équipe. Elles forment la proposition de Claire pour le prochain sprint. Les deux suivantes pèsent 18 points et attendent le sprint d'après. Ce calcul éclaire Claire, qui garde la décision. Si le transporteur change de système le mois prochain, elle remonte le suivi de livraison en tête sans refaire la division.</p>

    <h2>Un sprint de Claire, du jour 1 au jour 10</h2>
    <p>Le Guide place le Product Owner dans trois des quatre événements que contient un sprint&nbsp;: la planification, la revue et la rétrospective. Le quatrième, le <a href="/fr/daily-scrum">daily scrum</a>, est une réunion quotidienne de 15 minutes destinée aux développeurs. Le Product Owner y vient seulement s'il développe aussi. Entre ces rendez-vous, l'emploi du temps de Claire relève de l'usage.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Jour</th><th>Ce que fait Claire</th><th>Origine</th></tr></thead>
      <tbody>
        <tr><td>Jour 1</td><td>Au <a href="/fr/sprint-planning">sprint planning</a>, la réunion de planification, elle explique comment augmenter la valeur du produit. Toute l'équipe écrit ensuite l'objectif du sprint, son but unique, ici «&nbsp;Un client paie en trois fois et suit sa livraison&nbsp;». Les développeurs sélectionnent alors les stories</td><td>Guide Scrum</td></tr>
        <tr><td>Jours 2 à 4</td><td>Elle répond aux questions des développeurs dans l'heure et rencontre le service client</td><td>Usage</td></tr>
        <tr><td>Jour 5</td><td>Elle présente les stories suivantes pendant une heure d'<a href="/fr/backlog-refinement">affinement du backlog</a>, l'activité qui précise et découpe les éléments à venir</td><td>Guide Scrum pour l'activité, usage pour l'horaire</td></tr>
        <tr><td>Jours 6 à 9</td><td>Elle vérifie les stories terminées et rédige celles du sprint d'après</td><td>Usage</td></tr>
        <tr><td>Jour 10</td><td>En revue de sprint, elle discute de la suite avec les parties prenantes, puis elle participe à la <a href="/fr/retrospective">rétrospective</a></td><td>Guide Scrum</td></tr>
      </tbody>
    </table>
    </div>
    <p>Arriver au jour 1 avec quatre stories est un usage. Les développeurs peuvent prendre moins que les 24 points proposés, car le Guide leur laisse le choix des éléments du sprint, en discussion avec le Product Owner.</p>

    <h2>Au poker planning, l'usage veut que le Product Owner explique sans voter</h2>
    <p>Le <a href="/fr/planning-poker">poker planning</a> est une technique d'usage, absente du Guide. Chaque développeur choisit en secret une carte qui porte un nombre de points, puis tous retournent leur carte ensemble. Le Product Owner présente la story et répond aux questions. L'usage veut qu'il ne vote pas, sauf s'il développe lui-même. Cet usage s'accorde avec le Guide, qui confie la taille aux développeurs. Le Guide reconnaît au Product Owner une influence&nbsp;: il les aide à comprendre le besoin et à choisir des compromis.</p>
    <p>Les 8 points de «&nbsp;Comparer deux vélos&nbsp;» datent de l'affinement du sprint précédent. L'équipe avait voté dans une salle PokerAgile, une salle de vote en ligne. Alice avait choisi 5, Bob et Chloé 8, David 13. David imaginait une comparaison de tout le catalogue. Claire avait précisé le besoin&nbsp;: deux vélos seulement, sur six caractéristiques. Au second tour, les quatre cartes affichaient 8.</p>

    <h2>Product owner et product manager&nbsp;: une frontière fixée par l'usage</h2>
    <p>Le Guide Scrum ne mentionne pas le product manager (chef de produit). La distinction vient des entreprises et change de l'une à l'autre. Voici un partage courant.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Sujet</th><th>Product Owner, dans cet usage</th><th>Product manager</th></tr></thead>
      <tbody>
        <tr><td>Horizon</td><td>Le sprint en cours et les deux ou trois suivants</td><td>L'année et le marché</td></tr>
        <tr><td>Interlocuteurs</td><td>Les développeurs et les parties prenantes</td><td>Les clients, la direction et les commerciaux</td></tr>
        <tr><td>Livrable</td><td>Un Product Backlog ordonné</td><td>Une stratégie, un prix et une feuille de route</td></tr>
      </tbody>
    </table>
    </div>
    <p>Ce partage s'écarte du Guide, qui confie au Product Owner l'Objectif de Produit et toute la valeur du produit. Dans une petite structure comme la boutique de vélos, Claire tient les deux fonctions. Dans un grand groupe, un product manager peut fixer la stratégie de plusieurs équipes, chacune avec son Product Owner.</p>

    <h2>Questions fréquentes</h2>
    <h3>Le Product Owner est-il le chef de l'équipe&nbsp;?</h3>
    <p>Non. Le Guide Scrum écrit que l'équipe Scrum ne contient aucune hiérarchie. Le Product Owner décide de l'ordre du travail, et les développeurs décident seuls de la façon de le réaliser.</p>
    <h3>Qui peut annuler un sprint&nbsp;?</h3>
    <p>Le Product Owner, et lui seul. Le Guide Scrum prévoit ce cas quand l'objectif du sprint devient obsolète, par exemple si l'objectif était de lancer le paiement en trois fois et que la boutique y renonce.</p>

    <div class="cta">
      <a href="/fr" class="btn">Créer une salle</a>
    </div>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker">le guide du poker planning</a>,
      <a href="/fr/scrum">Scrum</a>,
      <a href="/fr/scrum-master">le Scrum Master</a>,
      <a href="/fr/backlog-refinement">l'affinement du backlog</a>,
      <a href="/fr/daily-scrum">le daily scrum</a>,
      <a href="/fr/definition-of-done">la Definition of Done</a>.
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
