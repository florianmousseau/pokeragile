<svelte:head>
  <title>Backlog refinement&nbsp;: définition, déroulé d'une séance et durée | PokerAgile</title>
  <meta name="description" content="Le backlog refinement (affinement, grooming) selon le Guide Scrum 2020&nbsp;: une activité continue. Une séance d'une heure et une story de 13 points découpée." />
  <link rel="canonical" href="https://pokeragile.com/fr/backlog-refinement" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/backlog-refinement" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Backlog refinement : définition, déroulé d\'une séance et durée',
    url: 'https://pokeragile.com/fr/backlog-refinement',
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
        name: 'Qui anime le backlog refinement ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le Guide Scrum ne nomme aucun animateur, puisqu\'il ne décrit aucune réunion d\'affinement. Dans l\'usage courant, le Product Owner présente les éléments et le Scrum Master surveille l\'horloge.' },
      },
      {
        '@type': 'Question',
        name: 'Faut-il affiner tout le Product Backlog ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Non. Le Guide Scrum demande d\'affiner le Product Backlog si nécessaire, sans donner de quantité. L\'usage courant garde prêts les éléments d\'un ou deux sprints à venir. Le bas du backlog reste grossier, car il changera encore.' },
      },
    ],
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/planning-poker" class="back-link">Guide du poker planning</a>

    <h1>Backlog refinement&nbsp;: définition, déroulé d'une séance et durée</h1>

    <p class="lead">
      Le backlog refinement, ou affinement du Product Backlog, consiste à découper et à préciser les prochains éléments de la liste de travail d'un produit. Le Guide Scrum 2020 en fait une activité continue de l'équipe Scrum, sans réunion ni durée imposées. Scrum est un cadre de travail en équipe par cycles courts, les sprints, et le Guide Scrum est son texte de référence. L'équipe Scrum réunit un Product Owner, qui porte la valeur du produit, un <a href="/fr/scrum-master">Scrum Master</a>, qui veille à la bonne application de Scrum, et des développeurs.
    </p>

    <h2>Affinement, affinage et grooming désignent la même activité</h2>
    <p>Le Product Backlog est la liste ordonnée de ce qui reste à faire pour améliorer le produit. Le <a href="https://scrumguides.org/scrum-guide.html" rel="noopener noreferrer">Guide Scrum 2020</a> nomme «&nbsp;Product Backlog refinement&nbsp;» le travail qui prépare ses éléments. Sa traduction française officielle écrit «&nbsp;affinement&nbsp;»&nbsp;:</p>
    <p>«&nbsp;L'affinement du Product Backlog consiste à décomposer et à définir davantage les éléments du Backlog en éléments plus fins et plus précis.&nbsp;»</p>
    <p>Les équipes françaises disent aussi «&nbsp;affinage&nbsp;», ou gardent «&nbsp;refinement&nbsp;». Le mot «&nbsp;grooming&nbsp;» (toilettage) circule encore dans l'usage, et le Guide 2020 ne l'emploie pas. Cette page garde «&nbsp;affinement&nbsp;».</p>

    <h2>Le Guide Scrum en fait une activité continue, hors de ses cinq événements</h2>
    <p><a href="/fr/scrum">Scrum</a> compte cinq événements&nbsp;: le Sprint, période de travail d'un mois au plus, et les quatre réunions qu'il contient. Le Sprint Planning ouvre le sprint, et l'équipe y choisit le travail à faire. Le <a href="/fr/daily-scrum">Daily Scrum</a> est le point quotidien de 15 minutes des développeurs. La Sprint Review présente le résultat du sprint, puis la Sprint Retrospective cherche comment mieux travailler. L'affinement n'en fait pas partie.</p>
    <p>Le Guide le décrit comme «&nbsp;une activité continue visant à ajouter des détails, tels qu'une description, un ordre et une taille&nbsp;». Une ligne de sa liste sur le déroulement du sprint dit&nbsp;: «&nbsp;Le Product Backlog est affiné si nécessaire&nbsp;».</p>
    <p>Les rôles tiennent en deux phrases du Guide. Les développeurs qui feront le travail sont responsables de sa taille. Le <a href="/fr/product-owner">Product Owner</a> peut les aider à comprendre les éléments et à trouver des compromis.</p>
    <p>La séance d'affinement inscrite à l'agenda vient donc de l'usage. Beaucoup d'équipes en tiennent une par semaine ou par sprint, et complètent par des échanges courts au fil des jours.</p>

    <h2>Un élément est prêt quand l'équipe peut le finir en un sprint</h2>
    <p>Le Guide donne un seul critère. Un élément que l'équipe Scrum peut terminer dans un seul sprint est prêt pour le sprint planning. Les éléments atteignent en général ce niveau après affinement.</p>
    <p>Le reste appartient à l'usage. Le Guide ne cite ni la <a href="/fr/user-story">user story</a>, la phrase qui décrit un besoin du point de vue de l'utilisateur, ni les <a href="/fr/story-points">story points</a>, l'unité qui mesure sa taille. Il ignore aussi la Definition of Ready, liste de conditions qu'une story doit remplir avant d'entrer dans un sprint. La page sur la <a href="/fr/definition-of-done">Definition of Done</a> compare les deux listes.</p>

    <h2>Exemple&nbsp;: une séance d'une heure au jour 5 du sprint</h2>
    <p>Exemple&nbsp;: l'équipe d'une boutique de vélos en ligne travaille en sprints de 2 semaines, soit 10 jours ouvrés. Claire est Product Owner. Alice, Bob, Chloé et David développent. Leur <a href="/fr/velocite">vélocité</a>, le nombre de points terminés par sprint, tourne autour de 24.</p>
    <p>Une story de 8 points attend déjà, prête, en haut du backlog. Claire apporte les trois éléments suivants. L'équipe les estime au <a href="/fr/planning-poker">poker planning</a>, où chacun choisit une carte en secret avant que tous la montrent en même temps. Elle <a href="/fr">crée une salle</a> sur PokerAgile pour voter.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Horaire</th><th>Sujet</th><th>Résultat</th></tr></thead>
      <tbody>
        <tr><td>0 h 00 à 0 h 05</td><td>Claire présente les trois éléments et leur ordre</td><td>Programme connu</td></tr>
        <tr><td>0 h 05 à 0 h 20</td><td>«&nbsp;Suivre ma livraison&nbsp;», questions et deux tours de vote</td><td>13 points, à découper</td></tr>
        <tr><td>0 h 20 à 0 h 40</td><td>Découpage en trois stories, un vote pour chacune</td><td>3, 5 et 5 points</td></tr>
        <tr><td>0 h 40 à 0 h 50</td><td>«&nbsp;Appliquer un code promo&nbsp;», critères d'acceptation (les conditions à vérifier pour valider la story) et vote</td><td>5 points</td></tr>
        <tr><td>0 h 50 à 0 h 57</td><td>«&nbsp;Filtrer les vélos par taille de cadre&nbsp;», vote</td><td>3 points</td></tr>
        <tr><td>0 h 57 à 1 h 00</td><td>Relevé des questions restées ouvertes</td><td>2 questions, que Claire posera aux transporteurs</td></tr>
      </tbody>
    </table>
    </div>
    <p>La séance a estimé 13 + 5 + 3, soit 21 points. Avec la story de 8 points déjà prête, le backlog compte 29 points prêts pour une vélocité de 24. Les 2 questions ouvertes portent sur des détails et n'empêchent pas l'équipe de finir ces stories en un sprint.</p>

    <h2>Une story de 13 points devient trois stories de 3, 5 et 5 points</h2>
    <p>La story dit&nbsp;: «&nbsp;En tant que client, je veux suivre ma livraison pour savoir quand mon vélo arrive.&nbsp;» Au premier tour, Alice vote 8, Bob et Chloé 13, David 21. Les deux votes extrêmes s'expliquent.</p>
    <p>Alice imaginait un simple lien vers le site du transporteur. David compte deux transporteurs, chacun avec sa propre interface technique. Claire confirme les deux transporteurs. Au second tour, les quatre cartes affichent 13.</p>
    <p>13 points représentent 54&nbsp;% de la vélocité de 24. L'équipe suit une règle tirée de l'usage et découpe toute story au-dessus de 8 points. Elle sépare donc la story en trois besoins que l'équipe peut livrer l'un sans l'autre.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Story issue du découpage</th><th>Alice</th><th>Bob</th><th>Chloé</th><th>David</th><th>Points retenus</th></tr></thead>
      <tbody>
        <tr><td>Voir le numéro de suivi et le lien du transporteur dans ma commande</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
        <tr><td>Voir les étapes de la livraison dans l'historique des commandes</td><td>5</td><td>5</td><td>5</td><td>8</td><td>5</td></tr>
        <tr><td>Recevoir un e-mail à chaque étape de la livraison</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td></tr>
      </tbody>
    </table>
    </div>
    <p>Sur la deuxième story, David vote 8. Bob lui rappelle que l'équipe termine la page d'historique des commandes dans le sprint en cours. Il restera seulement à y ajouter les étapes, et David se range à 5. Le total reste 3 + 5 + 5 = 13 points.</p>
    <p>Le découpage change surtout l'ordre. Claire place la story de 3 points en haut du backlog et descend celle de l'e-mail sous le code promo. Le client verra son numéro de suivi dès le prochain sprint, pour 3 points au lieu de 13.</p>

    <h2>Le Guide 2020 ne fixe aucune durée, l'édition 2017 parlait de 10&nbsp;%</h2>
    <p>Le Guide Scrum 2020 ne donne ni durée ni fréquence pour l'affinement. L'édition 2017 indiquait qu'il ne prend en général pas plus de 10&nbsp;% de la capacité de l'équipe de développement. Cette phrase a disparu en 2020.</p>
    <p>En comptant 7 heures de travail par jour, les 4 développeurs de l'exemple x 10 jours donnent 280 heures par sprint. Le repère de 2017 autoriserait 28 heures d'affinement par sprint, à répartir entre eux. La séance d'une heure coûte 4 heures aux développeurs, environ 1,4&nbsp;% de leur capacité. Les échanges courts et la préparation de Claire s'y ajoutent.</p>

    <h2>L'affinement prépare les éléments, le sprint planning les choisit</h2>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Critère</th><th>Affinement du backlog</th><th>Sprint planning</th></tr></thead>
      <tbody>
        <tr><td>Statut dans le Guide Scrum</td><td>Activité continue</td><td>Événement</td></tr>
        <tr><td>Moment</td><td>Pendant le sprint, pour les sprints suivants</td><td>À l'ouverture du sprint</td></tr>
        <tr><td>Durée maximale</td><td>Aucune</td><td>8 heures pour un sprint d'un mois</td></tr>
        <tr><td>Ce qui en sort</td><td>Des éléments découpés, décrits, ordonnés et estimés</td><td>Le Sprint Backlog, avec l'objectif de sprint, les éléments choisis et leur plan</td></tr>
      </tbody>
    </table>
    </div>
    <p>La frontière reste souple. Le Guide admet que l'équipe affine encore pendant le <a href="/fr/sprint-planning">sprint planning</a>&nbsp;: «&nbsp;Au fur et à mesure de la discussion, la Scrum Team affine ces éléments&nbsp;». Une équipe qui arrive sans éléments prêts y passe ses heures à voter, par exemple avec une autre technique d'<a href="/fr/estimation-agile">estimation agile</a>.</p>

    <h2>Questions fréquentes</h2>
    <h3>Qui anime le backlog refinement&nbsp;?</h3>
    <p>Le Guide Scrum ne nomme aucun animateur, puisqu'il ne décrit aucune réunion d'affinement. Dans l'usage courant, le Product Owner présente les éléments et le Scrum Master surveille l'horloge.</p>
    <h3>Faut-il affiner tout le Product Backlog&nbsp;?</h3>
    <p>Non. Le Guide Scrum demande d'affiner le Product Backlog si nécessaire, sans donner de quantité. L'usage courant garde prêts les éléments d'un ou deux sprints à venir. Le bas du backlog reste grossier, car il changera encore.</p>

    <div class="cta">
      <a href="/fr" class="btn">Créer une salle</a>
    </div>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker">le guide du poker planning</a>,
      <a href="/fr/sprint-planning">le sprint planning</a>,
      <a href="/fr/user-story">la user story</a>,
      <a href="/fr/story-points">les story points</a>,
      <a href="/fr/product-owner">le Product Owner</a>,
      <a href="/fr/scrum">la méthode Scrum</a>.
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
