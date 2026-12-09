# agentic-workflow

*English summary [below](#english).*

Les règles et l'outillage avec lesquels mon portfolio ([mathieubardey.fr](https://mathieubardey.fr)) est développé par
des agents IA (Claude Code), dans les règles d'une équipe : branche isolée, tests sur trois profils d'appareil, deux
revues indépendantes, pull request, puis relecture et merge par moi.

Ce dépôt publie le **circuit**, pas le produit : il se lit, il ne s'exécute pas. Les chemins qu'il cite (`src/`,
`tests/`, `PRODUCT.md`, skills) renvoient au dépôt du site, qui reste privé.

## Le circuit d'une feature

| Étape | Qui | Fichier |
|---|---|---|
| Cadrage : cible, messages, système visuel, règles du projet | moi | [`CLAUDE.md`](CLAUDE.md), [`DESIGN.md`](DESIGN.md) (le brief produit reste privé) |
| Code, dans une branche et un worktree dédiés | agent | [`.claude/commands/feature.md`](.claude/commands/feature.md) |
| Tests Playwright : desktop, Android et iOS émulés, en français et en anglais | agent | [`playwright.config.ts`](playwright.config.ts) |
| Revue indépendante : code et design, sans le raisonnement du premier agent | deux agents | [`.claude/agents/`](.claude/agents/) |
| Pull request, avec une preview Cloudflare par branche | agent | [`.claude/commands/feature.md`](.claude/commands/feature.md) |
| Relecture et merge, dans GitHub : le seul chemin vers la production | moi | [`.githooks/pre-push`](.githooks/pre-push) |

Le hook `pre-push` refuse en local tout push sur `main` et tout push forcé ; les règles du projet interdisent à
l'agent de le contourner, et le merge se fait dans GitHub, par moi.

## Les fichiers

- [`CLAUDE.md`](CLAUDE.md) : règles du projet lues par l'agent à chaque session (stack, workflow obligatoire,
  direction design). Les règles éditoriales propres au contenu du site en sont retirées.
- [`DESIGN.md`](DESIGN.md) : le système de design « Plan du réseau » : tokens, contrastes vérifiés, composants,
  règles d'accessibilité (200 % de taille de texte, `prefers-reduced-motion`).
- [`.claude/commands/feature.md`](.claude/commands/feature.md) : la commande `/feature`, du worktree à la PR.
- [`.claude/agents/code-reviewer.md`](.claude/agents/code-reviewer.md) et
  [`design-critic.md`](.claude/agents/design-critic.md) : les deux relecteurs.
- [`playwright.config.ts`](playwright.config.ts) : les trois profils de test et le serveur de build.
- [`.githooks/pre-push`](.githooks/pre-push) : le garde-fou local de la branche de production.

Copie régénérée automatiquement depuis le dépôt du site, après chaque merge qui touche l'un de ces fichiers.

## English

The rules and tooling I use to build my portfolio with AI agents (Claude Code) under a team's rules: isolated branch,
tests on three emulated device profiles, two independent reviews, a pull request, then my own review and merge. The
site's code stays private: this repository publishes the process, not the product, and is meant to be read, not run.
Files are in French.
