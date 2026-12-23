<svelte:head>
  <title>Comparatif des outils de poker planning&nbsp;: 7 critères qui comptent | PokerAgile</title>
  <meta name="description" content="Comment choisir un outil de poker planning en ligne&nbsp;: les 7 critères à vérifier soi-même, ce que PokerAgile fait, ce qu'il ne fait pas, et quand un autre outil est le bon choix." />
  <link rel="canonical" href="https://pokeragile.com/fr/comparatif-outils" />
  <link rel="alternate" hreflang="fr" href="https://pokeragile.com/fr/comparatif-outils" />
  <link rel="alternate" hreflang="en" href="https://pokeragile.com/planning-poker-tools" />
  <link rel="alternate" hreflang="x-default" href="https://pokeragile.com/planning-poker-tools" />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Comparatif des outils de poker planning : les 7 critères qui comptent',
    url: 'https://pokeragile.com/fr/comparatif-outils',
    description: 'Les sept critères pour choisir un outil de poker planning en ligne, vérifiables soi-même, et le périmètre exact de PokerAgile, y compris ce qu\'il ne sait pas faire.',
    isPartOf: { '@type': 'WebApplication', name: 'PokerAgile', url: 'https://pokeragile.com' },
  })}<\/script>`}
</svelte:head>

<div class="page container">
  <main id="main">
    <a href="/fr/planning-poker" class="back-link">Guide du poker planning</a>

    <h1>Comparatif des outils de poker planning&nbsp;: les 7 critères qui comptent</h1>

    <p class="lead">
      Tous les outils de poker planning en ligne annoncent la même chose&nbsp;: gratuit, sans
      inscription, en temps réel. Ces trois promesses ne trient rien. Voici les sept critères qui
      séparent réellement les outils, tous vérifiables en quelques minutes, sans nous croire sur
      parole.
    </p>

    <h2>1. À quel moment apparaît le mur de paiement</h2>
    <p>
      C'est le premier grief dans les avis négatifs des outils agiles en général&nbsp;: le prix arrive
      une fois le travail saisi. Un outil peut être «&nbsp;gratuit&nbsp;» et bloquer au sixième participant,
      à la troisième session du mois, ou au moment d'exporter. <strong>À vérifier</strong>&nbsp;: cherchez
      une page tarifs. Si elle existe, lisez la colonne gratuite en entier&nbsp;; si elle n'existe pas,
      la question est de savoir de quoi vit le service.
    </p>

    <h2>2. Ce que deviennent les sessions après la réunion</h2>
    <p>
      Un titre de user story nomme régulièrement un client. Selon l'outil, ce texte disparaît à la
      fermeture, vit quelques heures, ou reste indéfiniment dans un historique consultable.
      <strong>À vérifier</strong>&nbsp;: fermez la session, rouvrez son URL le lendemain. Si le contenu
      est toujours là, il est stocké, et la durée de conservation doit figurer quelque part.
    </p>

    <h2>3. Les scripts tiers chargés par la page</h2>
    <p>
      Une régie publicitaire, un outil d'analyse ou une police distante voient chaque visite, et
      pour un employeur européen, chacun est un transfert à documenter.
      <strong>À vérifier</strong>&nbsp;: outils de développement du navigateur, onglet Réseau, rechargez.
      Chaque domaine qui n'est pas celui du site est un tiers. Faites-le ici et le seul est
      challenges.cloudflare.com, la vérification Cloudflare Turnstile, chargée après un geste.
    </p>

    <h2>4. L'accessibilité réelle, pas la mention</h2>
    <p>
      Une réunion d'estimation à laquelle un membre de l'équipe ne peut pas participer est un
      problème d'équipe avant d'être un problème de conformité. Depuis juin 2025, la directive
      européenne sur l'accessibilité élargit par ailleurs l'obligation à de nombreux services
      numériques privés, et le secteur public français y est soumis depuis longtemps.
      <strong>À vérifier</strong>&nbsp;: rangez la souris, faites un tour complet au clavier avec
      <kbd>Tab</kbd> et <kbd>Entrée</kbd>. Si vous ne pouvez pas voter sans souris, la réponse est
      donnée.
    </p>

    <h2>5. Le poids de la page</h2>
    <p>
      Un outil dont la seule fonction est d'afficher des cartes n'a besoin ni de plusieurs
      mégaoctets de JavaScript, ni de trois secondes de démarrage. Le poids se paie en connexion
      mobile, en salle de réunion saturée, et en émissions.
      <strong>À vérifier</strong>&nbsp;: onglet Réseau, colonne des tailles transférées, en bas de la
      fenêtre.
    </p>

    <h2>6. Ce qui se passe quand quelqu'un perd sa connexion</h2>
    <p>
      C'est le défaut le plus courant et le moins visible sur une page d'accueil&nbsp;: un participant
      dont le wifi saute doit-il rejoindre la session à la main, et son vote survit-il&nbsp;?
      <strong>À vérifier</strong>&nbsp;: coupez le réseau vingt secondes en pleine session, rebranchez.
    </p>

    <h2>7. Le code est-il vérifiable</h2>
    <p>
      Un dépôt public ne garantit pas que le code publié est celui qui tourne, mais son absence
      rend toute affirmation invérifiable. C'est la différence entre une promesse et un fait
      contrôlable.
      <strong>À vérifier</strong>&nbsp;: cherchez un lien vers le dépôt, et regardez la date du dernier
      commit.
    </p>

    <h2>Le périmètre exact de PokerAgile</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Critère</th><th>PokerAgile</th></tr>
        </thead>
        <tbody>
          <tr><td>Mur de paiement</td><td>Aucun. Pas de version payante, pas de quota de sessions.</td></tr>
          <tr><td>Sessions après la réunion</td><td>En mémoire vive, jamais écrites sur disque, supprimées 24 h après la dernière activité.</td></tr>
          <tr><td>Scripts tiers</td><td>Un seul&nbsp;: Cloudflare Turnstile, après un geste. Deux cookies techniques&nbsp;: langue et thème.</td></tr>
          <tr><td>Accessibilité</td><td>WCAG 2.1 AA, navigation clavier complète, NVDA et VoiceOver, Lighthouse accessibilité 100.</td></tr>
          <tr><td>Poids</td><td>Moins de 50 Ko de JavaScript à la première visite, accueil ou salle, compression brotli, mesuré à chaque intégration continue.</td></tr>
          <tr><td>Perte de connexion</td><td>Reconnexion automatique du WebSocket, avec temporisation exponentielle.</td></tr>
          <tr><td>Code</td><td>Public, licence MIT.</td></tr>
        </tbody>
      </table>
    </div>

    <h2>Ce que PokerAgile ne sait pas faire</h2>
    <p>
      La liste est courte et volontaire, mais elle est disqualifiante pour certaines équipes. Autant
      le savoir avant d'ouvrir l'outil qu'après&nbsp;:
    </p>
    <ul>
      <li><strong>Aucun module dans Jira, Azure DevOps, Linear ou GitHub</strong>&nbsp;: les tickets vont et viennent par une extension de navigateur, décrite plus bas. Azure DevOps n'en a pas.</li>
      <li><strong>Aucun historique</strong> des sessions passées, aucun suivi de vélocité dans le temps. C'est la contrepartie directe du point 2.</li>
      <li><strong>Aucune équipe permanente</strong>, aucun compte.</li>
    </ul>
    <p>
      Si l'estimation doit arriver dans le ticket sans que personne ne clique, un outil intégré au
      gestionnaire de tickets fait le travail et PokerAgile non.
    </p>

    <h2>L'extension de navigateur, outil par outil</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Outil</th><th>Ouvre une salle avec</th><th>Écrit, après votre confirmation</th><th>Essayée sur</th></tr>
        </thead>
        <tbody>
          <tr><td>GitHub Projects</td><td>Les tickets ouverts et les brouillons d'une vue</td><td>Le champ numérique des points</td><td>Un vrai projet, le 23 décembre 2026</td></tr>
          <tr><td>Jira Cloud</td><td>Le sprint actif ou le backlog</td><td>Le champ des story points</td><td>Des réponses simulées seulement</td></tr>
          <tr><td>Linear</td><td>Un cycle ou une vue d'équipe</td><td>L'estimation</td><td>Des réponses simulées seulement</td></tr>
        </tbody>
      </table>
    </div>
    <p class="source">
      Chrome, Edge et Firefox, 100 tickets au plus, aucun jeton de l'outil de tickets. Elle n'est
      dans aucun magasin d'extensions&nbsp;:
      <a href="https://github.com/florianmousseau/pokeragile/tree/main/extension" rel="noopener noreferrer">téléchargement et installation à la main</a>.
    </p>

    <h2>Scrum Poker Online, ligne par ligne</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Fonction</th><th>Scrum Poker Online</th><th>PokerAgile</th></tr>
        </thead>
        <tbody>
          <tr><td>Salle sans compte</td><td>Oui</td><td>Oui</td></tr>
          <tr><td>Vos propres cartes</td><td>Avec un compte gratuit</td><td>Oui, sans compte</td></tr>
          <tr><td>Minuteur de vote</td><td>Premium, 40&nbsp;USD par an</td><td>Oui</td></tr>
          <tr><td>Moyenne et médiane</td><td>Premium</td><td>Oui</td></tr>
          <tr><td>Salle sans publicité</td><td>Premium du propriétaire de la salle</td><td>Oui</td></tr>
          <tr><td>La même salle à chaque réunion</td><td>Premium</td><td>Oui, par son lien enregistré</td></tr>
          <tr><td>Estimations exportées en CSV</td><td>Non</td><td>Oui</td></tr>
          <tr><td>Langues</td><td>6, dont l'italien</td><td>5, sans l'italien</td></tr>
          <tr><td>Intégration Jira native</td><td>Non</td><td>Non, une extension de navigateur</td></tr>
        </tbody>
      </table>
    </div>
    <p class="source">
      Lu le 22 décembre 2026 sur les pages
      <a href="https://www.scrumpoker-online.org/en/pricing/" rel="noopener noreferrer nofollow">prix</a>
      et <a href="https://www.scrumpoker-online.org/en/features/" rel="noopener noreferrer nofollow">fonctions</a>
      de Scrum Poker Online.
    </p>

    <h2>Les outils que l'on nous cite le plus souvent</h2>
    <p>
      Pour comparer par vous-même, les alternatives les plus courantes sont Planning Poker Online,
      PlanITpoker, Scrum Poker Online, Kollabe, TeamRetro et Planning Poker Live. Plusieurs sont
      d'excellents produits, mieux dotés que celui-ci sur les intégrations. Appliquez-leur les sept
      vérifications ci-dessus plutôt que nos affirmations ou les leurs&nbsp;: elles se font en dix
      minutes et elles tranchent.
    </p>

    <div class="cta">
      <a href="/fr" class="btn">Essayer PokerAgile</a>
    </div>

    <p class="related">
      À lire aussi&nbsp;:
      <a href="/fr/planning-poker">le guide du poker planning</a>,
      <a href="/fr/poker-planning-rgpd">poker planning et RGPD</a>,
      <a href="/fr/planning-poker-ia">faire voter une IA</a>,
      <a href="/fr/alternatives">les alternatives à la technique elle-même</a>.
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

  .lead { font-size: 1.05rem; color: var(--color-text-muted); }

  ul {
    padding-left: min(1.5rem, 24px);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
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

  kbd {
    font-family: var(--font-mono);
    font-size: 0.85em;
    padding: 0.1rem 0.35rem;
    border: 1px solid var(--color-border);
    border-radius: 4px;
    background: var(--color-surface);
  }

  .source { font-size: 0.875rem; color: var(--color-text-muted); }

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
