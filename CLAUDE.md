# Portfolio de Mathieu Bardey — règles pour Claude Code

## Objectif
Portfolio destiné à décrocher un CDI de **développeur senior / lead tech fullstack**
(Bordeaux sur site ou hybride, ou full remote). Cible et messages : `PRODUCT.md`.
Système visuel : `DESIGN.md` (géré avec la skill impeccable).

## Stack
- Vue 3.5 (SFC, JavaScript, pas de TypeScript) + Vite 8 ; animations en CSS, sans bibliothèque d'animation ; polices Overpass, Overpass Mono et Instrument Sans embarquées.
- `vite-plugin-singlefile` : le build produit un seul `dist/index.html` (JS, CSS, police intégrés) ; images dans `dist/img/`.
  Seconde page, le cas d'étude noov.ai (`cas-etude-noov.html`, entrée `src/case-study/`) : le plugin n'accepte qu'une entrée
  par build, `npm run build` fait donc deux passes (`vite build` puis `vite build --mode case-study`, sans vider `dist/`).
  Ses diagrammes Archify y sont des images statiques (SVG sombres dans `public/case-studies/noov/`), jamais le diagramme
  interactif (ni iframe, ni plein écran, ni export) ; ses captures en WebP dans `public/img/case-studies/noov/` ; fichiers listés dans
  `src/data/caseStudy.js`. Originaux et sources de régénération : `_inbox/` (hors git).
- Worker Cloudflare (`worker/index.js`) : sert `dist/` et reçoit le formulaire de contact (`POST /api/contact` : Turnstile,
  champ piège, envoi par la liaison `send_email`). Secrets `TURNSTILE_SECRET` et `CONTACT_TO` dans Cloudflare, jamais
  dans le dépôt ; clé publique Turnstile dans `src/config.js` (vide : formulaire masqué).
- Node 20.19+ ou 22.12+. `npm run dev` (5173), `npm run build`, `npm run preview` (4173).
- Bilingue : tout texte est dans `src/i18n/fr.js` **et** `src/i18n/en.js` (même structure). Toute modification de texte se fait dans les deux.
- Composants (`src/components/`), dans l'ordre de la page :
  - `TheHeader.vue` : en-tête collant (nom, Contact, CV, langue) et, sous 1024 px, rangée d'ancres qui défile.
  - `HeroSection.vue` : nom, rôle, stack, CTA ; `SkillGraph.vue` : titre cinétique « Je construis … » et graphe des compétences par domaine (liste sous 48em).
  - `ProfileSection.vue` : terminal façon neofetch (`whoami`).
  - `ProductsSection.vue` : plan du réseau (5 bandes de couche × 4 lignes de produit, capsules de correspondance) et fiches produit.
  - `CareerSection.vue` : parcours en `git log --graph` ; `MethodSection.vue` : circuit d'une feature avec les agents IA (sans ancre) ; `ContactSection.vue` : formulaire (`ContactForm.vue`), ligne e-mail, puis CV, LinkedIn et GitHub en boutons-icônes ; `TheFooter.vue`.
  - `SectionOpener.vue` : ouverture commune des sections (station, numéro, requête).
  - Données du plan et des couches : `src/data/network.js`, `src/data/skills.js`.
  - Cas d'étude noov.ai : `src/case-study/CaseStudyApp.vue` (page), `DiagramEmbed.vue` (diagramme en image statique) ; même
    `TheHeader.vue` (prop `home`) et `TheFooter.vue` que l'accueil ; textes sous `caseStudy` dans `fr.js` et `en.js`.
- Tokens (couleurs, tailles, durées) : `src/styles/tokens.css` ; styles communs : `src/styles/main.css`.
- `useReducedMotion` : toute animation passe par lui.
- Dépôt du site (privé), branche de production : `main`.
- Cloudflare Workers Builds (`wrangler.jsonc`, worker `portfolio`) : push sur `main` = **production** ; push sur toute autre branche = preview sur une URL propre à la branche (onglet Deployments/Previews du worker).

## Règles de contenu
*Retirées de cette copie publique : règles éditoriales propres au contenu du site.*

## Direction design
- Le site doit « faire développeur » (front **et** back) sur toute la page, pas seulement le hero : univers requêtes API / terminal, architecture vivante : graphe des compétences dans le hero, plan du réseau des produits (système « Plan du réseau », DESIGN.md).
- Spectaculaire mais jamais gadget ; pas de couleurs criardes ; pas d'alternance de fonds noir/gris/blanc/bleu ; pas de bleu roi.
- Toute valeur visuelle vient des tokens de `DESIGN.md` : pas de couleurs, tailles ou durées en dur.
- `prefers-reduced-motion` respecté partout ; performance mobile prioritaire (le graphe du hero et le plan des produits se dégradent proprement en listes et en défilement sur mobile).

## Workflow (obligatoire)
1. **Jamais de travail sur `main`.** Une session ou une feature = une branche (`feat/<slug>`, `fix/<slug>`, `design/<slug>`) dans **son propre worktree**.
   - Si la session tourne déjà dans un worktree créé par Claude Code, renomme simplement la branche si besoin.
   - Sinon, avant toute modification :
     `git worktree add .claude/worktrees/<slug> -b feat/<slug>` puis `npm install` dans ce dossier, et travaille uniquement là.
2. Petits commits atomiques, messages en français à l'impératif.
3. Le build doit passer.
4. Tests : `npx playwright test` (projets `desktop`, `mobile-android`, `mobile-ios`, FR et EN). Regarde les captures dans `test-results/screens/` et corrige ce qui cloche. Si le port est pris (autre worktree), relance avec `PORT=4174` (ou suivant).
5. **Revue indépendante** : lance en parallèle les sous-agents `code-reviewer` et `design-critic` (ce dernier si le rendu change). Donne-leur la branche, la description de la feature et la cible ; **pas ton raisonnement**. Dis-leur que les tests sont déjà lancés : ils lisent `test-results/` sans relancer Playwright (deux runs dans un même worktree se marchent dessus).
6. Corrige tous les P0/P1. Un point rejeté se justifie dans la PR. Re-build + re-tests après correction.
7. `git push -u origin HEAD` (crée la preview Cloudflare de la branche), puis `gh pr create --base main` (voir le gabarit de `/feature`).
8. **Ne jamais merger, ne jamais pousser sur `main`, jamais de force-push.** Mathieu relit et merge (le merge déploie en prod). Le hook git `.githooks/pre-push` refuse ces pushes : ne le contourne jamais (`--no-verify`, `core.hooksPath`).

## Commandes du projet
- `/design-kickoff` : brief, critique Fable de l'existant, système de design (`DESIGN.md`)
- `/feature <description>` : workflow complet worktree → code → tests → revue → PR
- Impeccable : `/impeccable critique|audit|polish|adapt|typeset|animate <cible étroite>`
  - Appelle le lanceur par son chemin relatif depuis la racine du worktree : `.claude/skills/impeccable/scripts/impeccable <verbe>` (autorisé sans confirmation ; un chemin absolu ou `npx impeccable` redemande).
