<svelte:head>
  <title>Scrum&nbsp;: définition de la méthode, équipe, événements et artefacts | PokerAgile</title>
  <meta name="description" content="Scrum expliqué avec le Guide Scrum 2020&nbsp;: l'équipe et ses 3 responsabilités, les 5 événements et leurs durées, les 3 artefacts, un sprint de 10 jours." />
  <link rel="canonical" href="https://pokeragile.com/fr/scrum" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/scrum" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Scrum : définition de la méthode, équipe, événements et artefacts',
    url: 'https://pokeragile.com/fr/scrum',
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
        name: 'Que veut dire le mot Scrum ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Scrum désigne la mêlée au rugby, en anglais. Le mot ne forme aucun sigle et s\'écrit donc avec une seule majuscule.' },
      },
      {
        '@type': 'Question',
        name: 'Qui a inventé Scrum ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Ken Schwaber et Jeff Sutherland. Selon le Guide Scrum, ils l\'ont présenté ensemble pour la première fois à OOPSLA, une conférence américaine sur la programmation, en 1995, puis ils ont écrit la première version du Guide en 2010.' },
      },
      {
        '@type': 'Question',
        name: 'Scrum sert-il seulement en informatique ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Non. Le Guide Scrum 2020 constate que des équipes l\'emploient dans de nombreux domaines au-delà du logiciel, où Scrum est né. Il appelle Developers tous ceux qui font le travail, quel que soit leur métier.' },
      },
    ],
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/planning-poker" class="back-link">Guide du poker planning</a>

    <h1>Scrum&nbsp;: définition de la méthode, équipe, événements et artefacts</h1>

    <p class="lead">
      Scrum est un cadre de travail dans lequel une petite équipe construit un produit par cycles d'un mois au plus, appelés sprints. Le Guide Scrum 2020 le décrit en trois responsabilités, cinq événements et trois artefacts, et le langage courant parle de «&nbsp;méthode Scrum&nbsp;».
    </p>

    <h2>Le Guide Scrum définit Scrum comme un cadre de travail léger</h2>
    <p>Le <a href="https://scrumguides.org/scrum-guide.html" rel="noopener noreferrer">Guide Scrum 2020</a> est le texte de référence, gratuit. Sa traduction française officielle le définit ainsi. «&nbsp;Scrum est un cadre de travail léger qui aide les personnes, les équipes et les organisations à générer de la valeur grâce à des solutions adaptatives pour des problèmes complexes.&nbsp;»</p>
    <p>Le Guide parle de cadre de travail (framework en anglais) et le dit volontairement incomplet. Il fixe quelques règles et laisse chaque équipe choisir ses techniques. L'expression «&nbsp;méthode Scrum&nbsp;» vient de l'usage.</p>
    <p>Scrum repose sur l'empirisme et la pensée Lean. L'équipe décide d'après ce qu'elle observe, et la pensée Lean réduit le gaspillage. Elle rend son travail visible, l'examine souvent et corrige dès qu'elle voit un écart. Le Guide nomme ces trois piliers transparence, inspection et adaptation.</p>

    <h2>La Scrum Team réunit trois responsabilités, sans hiérarchie</h2>
    <p>Selon le Guide, la Scrum Team (l'équipe Scrum) se compose d'un Scrum Master, d'un Product Owner et de Developers. Elle compte habituellement dix personnes au plus. Elle n'a ni sous-équipe ni hiérarchie, et décide elle-même qui fait quoi.</p>
    <ul>
      <li>Le <a href="/fr/product-owner">Product Owner</a> («&nbsp;propriétaire du produit&nbsp;») est redevable de la valeur du produit. Il ordonne le Product Backlog (backlog veut dire travail en attente), la liste de ce qui reste à faire.</li>
      <li>Le <a href="/fr/scrum-master">Scrum Master</a> est redevable de la mise en place de Scrum et de l'efficacité de l'équipe. Le Guide le décrit comme un leader au service de l'équipe.</li>
      <li>Les Developers (développeurs) fabriquent le produit. Le Guide emploie ce mot pour tous les métiers, chercheurs compris.</li>
    </ul>
    <p>Le Guide de 2020 parle de responsabilités (accountabilities en anglais). «&nbsp;Rôles&nbsp;» est le mot des éditions précédentes, resté dans l'usage.</p>
    <p>Exemple&nbsp;: l'équipe d'une boutique de vélos en ligne compte six personnes. Claire est Product Owner, Hugo est Scrum Master. Alice, Bob, Chloé et David développent.</p>

    <h2>Cinq événements, dont le sprint qui contient les quatre autres</h2>
    <p>Le sprint dure un mois ou moins, et sa durée reste fixe. Un nouveau sprint commence dès que le précédent finit. Les quatre autres événements ont lieu à l'intérieur, et le Guide limite la durée de chacun (timebox).</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Événement</th><th>Ce que l'équipe y fait</th><th>Durée maximale selon le Guide</th></tr></thead>
      <tbody>
        <tr><td>Sprint</td><td>Tout le travail, les quatre autres événements compris</td><td>Un mois</td></tr>
        <tr><td><a href="/fr/sprint-planning">Sprint Planning</a></td><td>Fixer l'objectif du sprint et choisir le travail</td><td>8 heures pour un sprint d'un mois</td></tr>
        <tr><td><a href="/fr/daily-scrum">Daily Scrum</a></td><td>Regarder l'avancée vers l'objectif et préparer la journée</td><td>15 minutes, chaque jour ouvré</td></tr>
        <tr><td>Sprint Review</td><td>Montrer le résultat aux parties prenantes et décider de la suite</td><td>4 heures pour un sprint d'un mois</td></tr>
        <tr><td>Sprint Retrospective</td><td>Chercher comment mieux travailler au sprint suivant</td><td>3 heures pour un sprint d'un mois</td></tr>
      </tbody>
    </table>
    </div>
    <p>Les parties prenantes sont les personnes que le produit concerne, comme les clients ou la direction. Pour un sprint plus court, le Guide dit seulement que l'événement est «&nbsp;généralement plus court&nbsp;».</p>
    <p>L'usage applique une proportion. Pour 2 semaines, cela donne au plus 4 heures de Sprint Planning, 2 heures de Sprint Review et 1 h 30 de <a href="/fr/retrospective">rétrospective</a>. Beaucoup d'équipes appellent ces réunions des «&nbsp;cérémonies&nbsp;», un mot absent du Guide.</p>

    <h2>Trois artefacts, chacun lié à un engagement</h2>
    <p>Un artefact représente un travail ou une valeur. Il rend l'information visible de l'équipe comme des parties prenantes. Le Guide en définit trois et attache à chacun un engagement, qui sert de repère pour mesurer l'avancée.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Artefact</th><th>Contenu</th><th>Engagement</th></tr></thead>
      <tbody>
        <tr><td>Product Backlog</td><td>La liste ordonnée de ce qui est nécessaire pour améliorer le produit</td><td>L'Objectif de Produit (Product Goal), la cible à long terme</td></tr>
        <tr><td>Sprint Backlog</td><td>L'objectif du sprint, les éléments choisis et le plan pour les livrer</td><td>L'Objectif de Sprint (Sprint Goal)</td></tr>
        <tr><td>Increment</td><td>Un résultat utilisable, qui s'ajoute à tous les précédents</td><td>La <a href="/fr/definition-of-done">Definition of Done</a>, les critères d'un travail terminé</td></tr>
      </tbody>
    </table>
    </div>
    <p>L'équipe précise et découpe en continu les éléments du Product Backlog. Le Guide nomme cette activité l'<a href="/fr/backlog-refinement">affinement du Product Backlog</a>.</p>

    <h2>Un sprint de 10 jours dans la boutique de vélos, jour par jour</h2>
    <p>Exemple&nbsp;: l'équipe de Claire travaille en sprints de 2 semaines, soit 10 jours ouvrés. Elle estime ses demandes en points, une unité relative de taille. Une demande de 8 points exige nettement plus d'effort qu'une demande de 3. L'équipe termine environ 24 points par sprint.</p>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Jour</th><th>Ce qui se passe</th><th>Points terminés</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Sprint Planning de 2 heures. L'objectif du sprint&nbsp;: un client réserve un vélo en ligne et le retire en magasin. L'équipe retient 4 demandes de 8, 8, 5 et 3 points, soit 24 points.</td><td>0</td></tr>
        <tr><td>2 à 4</td><td>Daily Scrum de 15 minutes chaque matin, jusqu'au jour 10. Alice termine l'affichage du stock par magasin (3 points) au jour 3.</td><td>3</td></tr>
        <tr><td>5</td><td>Chloé et David terminent le choix du magasin de retrait (8 points).</td><td>11</td></tr>
        <tr><td>6</td><td>Une heure d'affinement. Claire présente les demandes du sprint suivant et les développeurs les estiment.</td><td>11</td></tr>
        <tr><td>7 à 9</td><td>Bob et Alice terminent la réservation d'un créneau (8 points) au jour 8. L'e-mail de confirmation (5 points) attend encore ses tests au soir du jour 9.</td><td>19</td></tr>
        <tr><td>10</td><td>Sprint Review d'une heure le matin, rétrospective de 45 minutes l'après-midi.</td><td>19</td></tr>
      </tbody>
    </table>
    </div>
    <p>L'e-mail de confirmation ne respecte pas la Definition of Done de l'équipe, qui exige des tests automatisés. Selon le Guide, il ne peut pas être présenté à la Sprint Review et retourne au Product Backlog.</p>
    <p>L'équipe compte donc 3 + 8 + 8 = 19 points sur les 24 prévus. L'objectif du sprint est atteint, puisqu'un client peut réserver son vélo et le retirer. Claire replace l'e-mail en haut du Product Backlog. En rétrospective, l'équipe décide d'écrire les tests en même temps que le code.</p>

    <h2>Les story points et le poker planning viennent de l'usage</h2>
    <p>Le Guide Scrum demande aux Developers de donner une taille aux éléments du Product Backlog, sans dire comment. Il ne cite ni les <a href="/fr/story-points">story points</a> (les points de l'exemple), ni la <a href="/fr/user-story">user story</a>, une demande écrite du point de vue de l'utilisateur. Il ne cite pas davantage la Definition of Ready, la liste des conditions qu'une demande remplit avant d'entrer dans un sprint.</p>
    <p>Il ne cite pas non plus la <a href="/fr/velocite">vélocité</a>, le nombre de points terminés par sprint. Dans l'exemple, elle est d'environ 24 d'habitude, et de 19 pour ce sprint. Ces outils viennent des équipes.</p>
    <p>Au jour 6, l'équipe de Claire estime avec le <a href="/fr/planning-poker">poker planning</a>, une technique courante. Chacun choisit une carte en secret, puis tout le monde retourne sa carte en même temps.</p>

    <h2>Scrum appliqué à moitié ne s'appelle plus Scrum</h2>
    <p>La note de fin du Guide est nette. Une équipe peut n'appliquer que certaines parties de Scrum, mais le résultat ne sera pas du Scrum. Le Guide ajoute que Scrum sert de conteneur à d'autres techniques.</p>
    <p>Scrum est l'une des plus connues des approches que l'on range sous le nom de <a href="/fr/methode-agile">méthode agile</a>. Kanban y est souvent rangé aussi, et son guide n'impose pas de sprint. Le comparatif <a href="/fr/kanban-vs-scrum">Kanban vs Scrum</a> détaille leurs différences.</p>

    <h2>Questions fréquentes</h2>
    <h3>Que veut dire le mot Scrum&nbsp;?</h3>
    <p>Scrum désigne la mêlée au rugby, en anglais. Le mot ne forme aucun sigle et s'écrit donc avec une seule majuscule.</p>
    <h3>Qui a inventé Scrum&nbsp;?</h3>
    <p>Ken Schwaber et Jeff Sutherland. Selon le Guide Scrum, ils l'ont présenté ensemble pour la première fois à OOPSLA, une conférence américaine sur la programmation, en 1995, puis ils ont écrit la première version du Guide en 2010.</p>
    <h3>Scrum sert-il seulement en informatique&nbsp;?</h3>
    <p>Non. Le Guide Scrum 2020 constate que des équipes l'emploient dans de nombreux domaines au-delà du logiciel, où Scrum est né. Il appelle Developers tous ceux qui font le travail, quel que soit leur métier.</p>

    <div class="cta">
      <a href="/fr" class="btn">Créer une salle</a>
    </div>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker">le guide du poker planning</a>,
      <a href="/fr/product-owner">le Product Owner</a>,
      <a href="/fr/scrum-master">le Scrum Master</a>,
      <a href="/fr/daily-scrum">le Daily Scrum</a>,
      <a href="/fr/sprint-planning">le sprint planning</a>,
      <a href="/fr/kanban-vs-scrum">Kanban vs Scrum</a>.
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
