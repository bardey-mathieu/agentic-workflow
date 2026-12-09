---
description: Workflow complet d'une feature — worktree, code, tests desktop/mobile, revue indépendante, PR
argument-hint: <description de la feature>
---

Feature demandée : $ARGUMENTS

Suis ces étapes dans l'ordre et tiens une liste de tâches à jour.

0. **Isolation.** `git branch --show-current` et `git worktree list`.
   - Sur `main` ou dans le dossier principal : choisis un slug court, crée
     `git worktree add .claude/worktrees/<slug> -b feat/<slug>`, lance `npm install` dedans,
     et ne travaille plus que dans ce dossier.
   - Déjà dans un worktree dédié : renomme la branche en `feat/<slug>` si nécessaire.
1. **Cadrage.** Relis `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`. Si la feature touche au rendu,
   cadre-la avec la skill impeccable (`shape`) avant d'écrire du code.
2. **Plan court** : fichiers touchés, risques, tests. Affiche-le et continue, sauf ambiguïté majeure
   (dans ce cas, pose une seule question).
3. **Code**, en commits atomiques. Textes : toujours `fr.js` et `en.js`.
4. **Build + tests** : `npx playwright test`. Regarde les captures desktop et mobile dans
   `test-results/screens/`. Corrige. Termine par un run complet vert : c'est lui que liront les revues.
5. **Revue indépendante** : lance **en parallèle** `code-reviewer` et, si le rendu change,
   `design-critic` (cible = les sections touchées). Transmets branche, description, cible — pas ton raisonnement —
   et précise : « Tests déjà lancés sur ce commit, ne relance pas Playwright : lis `test-results/`
   (captures dans `test-results/screens/`). » Deux runs en parallèle dans le même worktree se disputent
   le port, `dist/` et les captures.
6. **Corrections** : tous les P0/P1. Re-build, re-tests (toi seul). En cas de changements importants, relance une seule fois la revue.
7. **PR** : `git push -u origin HEAD` puis `gh pr create --base main` avec ce corps :
   - **Quoi / pourquoi**
   - **Captures** : sections et viewports vérifiés
   - **Tests** : résultat par projet (desktop, mobile-android, mobile-ios)
   - **Revue** : corrigé / rejeté (avec raison) / restant P2-P3
   - **Comment tester** : URL de preview Cloudflare de la branche si elle existe
8. **Ne merge pas.** Donne le lien de la PR et rappelle le nettoyage après merge :
   `git worktree remove .claude/worktrees/<slug>` puis `git branch -d feat/<slug>`.
