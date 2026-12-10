---
name: Portfolio de Mathieu Bardey
description: L'architecture de vingt ans de produits, dessinée comme un plan de réseau.
colors:
  ink: "#14171D"
  ink-raised: "#1B1F27"
  ink-line: "#2A303B"
  paper: "#E8E6E1"
  paper-hover: "#C9C6BF"
  paper-muted: "#A3A8B0"
  paper-faint: "#737985"
  line-client: "#C8A14A"
  line-api: "#4FA3A5"
  line-ai: "#A79BC9"
  line-data: "#8DB580"
  line-pay: "#D07A5A"
  status-ok: "#8DB580"
  status-error: "#D07A5A"
  term-command: "#F9F1A5"
typography:
  display:
    fontFamily: "Overpass, Instrument Sans, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 4vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Overpass, Instrument Sans, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.8vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  kinetic:
    fontFamily: "Overpass, Instrument Sans, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.1vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Overpass, Instrument Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
  ui:
    fontFamily: "Overpass, Instrument Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Overpass, Instrument Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.08em"
  mono:
    fontFamily: "Overpass Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "4px"
  md: "10px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
  "10": "128px"
components:
  cta-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "44px"
  cta-secondary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "44px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.paper-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-available:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  terminal:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
  product-card:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.paper}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "24px"
  layer-card:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.paper}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "24px"
  station:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "12px"
  station-interchange:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "18px"
  skip-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
---

# Design System: Portfolio de Mathieu Bardey

## Overview

**Creative North Star: "Plan du réseau"**

Le site est un plan de réseau, au sens des plans de transport à la Beck : une carte schématique où chaque brique
d'architecture est une station et chaque produit une ligne. Les cinq couches de la stack (interface, API, IA, données,
paiements) sont des bandes horizontales ; les quatre produits sont des lignes verticales qui les traversent comme des
cages d'ascenseur traversent les étages d'une gare. Une station existe là où un produit utilise réellement une couche.
Tout le site vit sur une seule surface encre ; la couleur n'apparaît que là où quelque chose sert ou bouge.

La densité est celle d'un plan : beaucoup d'information, rangée sur une grille stricte (module de 24 px, tracés à 90°
et coudes à 45°), lisible d'un coup d'œil par le recruteur et explorable par le décideur technique. Les lignes de
requête et le terminal sont une signalétique nourrie de données réelles, pas des démonstrations ; le parcours est un `git log --graph` de 2004
à aujourd'hui. Le système rejette le look « template IA » (dégradés, verre dépoli, lueurs), l'alternance de fonds et le
bleu roi.

Le premier écran est un graphe vivant des compétences : cinq domaines (les couches), leurs technologies en éventail,
et des liens entre ce qui a tourné ensemble ; un titre cinétique « Je construis … » fait défiler une réalisation par
domaine et allume le sien. Les produits et leurs lignes ne sont dessinés qu'une fois, dans le plan de la section
Produits : chaque section répond à une seule question (le hero : ce que je sais faire ; Produits : où je l'ai fait ;
Parcours : quand). La polyvalence y est un atout d'équipe, jamais « je fais tout seul ».

**Key Characteristics:**
- Une seule surface encre du haut au bas de la page ; une seule surface surélevée.
- Couleur de couche réservée aux stations, aux lignes et aux requêtes actives, toujours doublée d'un code texte.
- Grille modulaire de 24 px ; tracés à 90°, coudes à 45°.
- Trois voix typographiques : signalétique (Overpass), lecture (Instrument Sans), machine (Overpass Mono).
- Mouvement à vitesse d'horaire : linéaire pour ce qui circule, court et sans rebond pour le reste.

**Glossaire** : produit = ligne ; brique d'architecture = station ; couche = bande (plan 2D) ou domaine (graphe du hero).

## Colors

Une encre profonde et unique, un papier chaud pour le texte, et cinq couleurs de couche désaturées qui ne servent qu'à
dire « où » et « ce qui est actif ». Thème sombre unique : `color-scheme: dark`, `<meta name="theme-color"
content="#14171D">`.

### Primary
- **Papier de plan** (paper) : texte principal, fond du CTA principal, ligne sélectionnée sur le plan, anneau de focus.
  C'est la couleur de l'action : ce qui est cliquable et ce qui est choisi.

### Secondary
Les cinq couleurs de couche. Chacune ne s'emploie que pour sa couche (station, segment de ligne, requête en transit,
badge de méthode) et toujours avec son code texte.
| Token | Nom | Couche | Code |
|---|---|---|---|
| line-client | Ocre signalétique | Interface mobile et web | UI |
| line-api | Sarcelle de quai | API et temps réel | API |
| line-ai | Lilas gris | Intelligence artificielle | IA |
| line-data | Sauge | Cloud et données | DATA |
| line-pay | Terre cuite | Paiements et exploitation | PAY |

**Statut** : `status-ok` est un alias de la sauge pour « disponible » et `200 OK` ; il s'accompagne toujours du mot.
`status-error` est un alias de la terre cuite pour « Échec » et les champs en erreur du formulaire de contact ;
toujours avec le mot ou le message (5,7:1 sur ink).

**Commande** : `term-command`, le jaune pâle de PowerShell (Windows Terminal), colore la seule commande saisie dans le
terminal du Profil (`whoami`). Hors des couches, une occurrence par écran, jamais ailleurs.

### Neutral
- **Encre de nuit** (ink) : fond unique de toute la page.
- **Encre relevée** (ink-raised) : seule surface surélevée (fiches, terminal, panneaux).
- **Filet** (ink-line) : séparateurs décoratifs, limites de bande et grille du plan ; jamais porteur d'information.
- **Papier de survol** (paper-hover) : survol du CTA principal.
- **Papier atténué** (paper-muted) : texte secondaire, libellés, tags, ponctuation et clés de code.
- **Papier effacé** (paper-faint) : lignes inactives du plan, bordure des actions secondaires, grand texte secondaire.

### Contrastes vérifiés (WCAG 2.x)
| Paire | Sur ink | Sur ink-raised | Usage autorisé |
|---|---|---|---|
| paper | 14,4:1 | 13,2:1 | tout texte |
| paper-muted | 7,5:1 | 6,9:1 | tout texte |
| paper-faint | 4,1:1 | 3,8:1 | texte ≥ 24 px (ou 19 px gras), éléments graphiques, bordures |
| line-client | 7,4:1 | 6,8:1 | texte et graphiques de la couche |
| line-api | 6,1:1 | 5,6:1 | idem |
| line-ai | 7,0:1 | 6,4:1 | idem |
| line-data / status-ok | 7,7:1 | 7,1:1 | idem |
| line-pay | 5,7:1 | 5,2:1 | idem |
| term-command | 15,5:1 | 14,3:1 | commande du terminal du Profil |
| ink sur paper (CTA) | 14,4:1 | | |
| ink sur paper-hover | 10,5:1 | | |
| ink-line | 1,35:1 | 1,25:1 | décoratif uniquement |

`::selection` : fond papier, texte encre. **Contraste forcé** (`forced-colors: active`) : les stations et lignes passent
en `CanvasText`, la sélection et le focus en `Highlight` ; les codes texte UI, API, IA, DATA, PAY portent seuls
l'information.

### Named Rules
**The One Ground Rule.** Une seule surface de page, l'encre de nuit, du hero au pied de page. Les sections se séparent
par un filet, un numéro de station et l'espacement, jamais par un changement de fond.

**The Live Colour Rule.** La couleur marque ce qui sert ou bouge. Au repos, les lignes sont en papier effacé ; seule la
ligne sélectionnée s'allume en papier, et seules les stations et requêtes actives prennent leur couleur de couche.
Jamais d'aplat de couleur de couche sur une surface. Deux exceptions, pour que les cinq couches se lisent sans
interaction : dans le graphe du premier écran, l'anneau de chaque domaine garde sa couleur au repos ; sur
l'image de partage, figée, toutes les stations portent la couleur de leur couche, lignes au repos.

**The Never Colour Alone Rule.** Une couleur de couche n'est jamais seule à porter une information : elle accompagne
toujours le code texte de la couche (UI, API, IA, DATA, PAY) ou son nom. Un daltonien ou un écran en contraste forcé
lit le plan entier.

**The No Brand Colour Rule.** Aucun produit n'a de couleur propre : les quatre produits sont des lignes neutres qui
traversent des stations colorées par couche. Aucun n'est mis en avant par la couleur, l'épaisseur ou la position.
L'ordre est du plus récent au plus ancien pour les quatre (noov.ai, Spreedl, HugAvenue, Chichou) : la première place
découle de la date, pas d'une mise en avant, et tous les produits sont arrêtés.

## Typography

**Display Font:** Overpass (avec Instrument Sans, system-ui)
**Body Font:** Instrument Sans (avec system-ui)
**Label/Mono Font:** Overpass 600 en capitales pour les libellés ; Overpass Mono 400 pour la voix machine

**Character:** Overpass descend de la signalétique routière : franche, lisible de loin, faite pour nommer des lieux,
c'est la voix des stations, des titres et des commandes. Instrument Sans porte la lecture longue. Overpass Mono est la
voix de la machine : requêtes, réponses, stack, dates. Les deux Overpass partagent leur dessin, le passage du nom à la
donnée reste cohérent.

**Chargement** : polices embarquées en `woff2`, sous-ensemble latin, `font-display: swap`. Budget total des polices :
120 Ko au plus. Overpass (600, 700, 800) et Overpass Mono (400) arrivent avec la première section refondue qui les
emploie ; le mono n'existe qu'en graisse 400.

### Hierarchy
- **Display** (800, clamp(2.5rem → 4.5rem), 1,05, −0,02em) : nom dans le H1 du premier écran, et nulle part ailleurs.
- **Headline** (700, clamp(1.75rem → 2.5rem), 1,15, −0,02em) : titre de section, une affirmation, pas une étiquette.
- **Kinetic** (700, clamp(1.5rem → 2rem), 1,15, −0,02em) : titre cinétique du premier écran, un cran sous headline : à
  côté du nom en display, il ne lui dispute pas le regard (le nom reste la seule grande masse).
- **Title** (700, 1.25rem, 1,25) : nom de produit, de couche, de poste ; rôle sous le nom en mobile.
- **UI** (600, 1rem, 1,25) : libellé des CTA, ancres de navigation, contrôles du hero.
- **Body** (400, 1.0625rem, 1,6) : texte courant, 65 à 75 caractères de large au plus (`--measure` : 32em ; en `ch`,
  la largeur du zéro d'Instrument Sans, 65ch en laissait passer 85 à 95).
- **Body-sm** (400, 0.9375rem, 1,6) : texte des fiches et des panneaux.
- **Label** (Overpass 600, 0.8125rem, +0,08em, capitales) : code de couche, numéro de section, en-tête du terminal,
  badge de méthode d'une requête, intitulé de champ. Le **nom de station** (sa technologie, sur le plan des Produits)
  prend la même graisse et la même taille en casse normale, sans interlettrage : en capitales, « Google Cloud » ne
  tiendrait pas entre deux voies.
- **Mono** (Overpass Mono 400, 0.875rem, 1,55) : commandes, réponses JSON, lignes `stack:` et `période:`, dates du
  parcours. 60 caractères par ligne au plus ; au-delà, le bloc défile horizontalement (`overflow-x: auto`). Le
  terminal du Profil, contenu principal de sa section, passe à `--text-terminal` (clamp 0.875rem → 1rem).

Graisses en tokens : `--weight-regular` 400, `--weight-semibold` 600, `--weight-bold` 700, `--weight-black` 800.

### Named Rules
**The 13 px Floor Rule.** Aucun texte sous 0.8125rem (13 px), sur aucun écran. Les tailles de texte sont en `rem`,
jamais en `px`, pour respecter le réglage de taille de texte du navigateur ; les traits, rayons et dessins du plan
restent en `px`. Seule exception : dans la scène en volume du hero, les libellés des domaines au loin, que la
perspective réduit et que la brume pâlit (c'est la profondeur) ; ceux du domaine que regarde la caméra restent à 13 px
au moins une fois projetés (test Playwright) ; en vue d'ensemble, les noms des technologies sont effacés et les cinq
codes, à la même taille, dépassent 13 px (test Playwright) ; un clic ou le focus clavier amène la caméra sur n'importe quel domaine,
y compris en animations réduites.

**The 200 % Rule.** À 200 % de taille de texte (réglage du navigateur), de 320 px à l'écran le plus large, la page ne
déborde jamais en largeur et aucun texte n'est rogné (WCAG 1.4.4 et 1.4.10). Une ligne cède dans cet ordre : elle se
replie, puis un mot plus long que la ligne se coupe (`overflow-wrap: anywhere` sur les titres, les lignes à séparateurs
et le texte des postes), puis un élément redondant s'efface (voir En-tête). Seuls la rangée des ancres et le plan
Produits défilent, à l'intérieur de leur cadre ; l'un comme l'autre se fond au bord, du côté où il dépasse (classes
`more-start` / `more-end`, `useEdgeFade.js`), sur `--space-7`, 15 % du cadre et ce qui reste à faire défiler au plus :
un dépassement de quelques pixels ne fond pas ce qui se voit. Choisir une ligne sur le plan qui défile l'amène au
milieu du cadre, hors des fondus (le plan défile seul, instantanément avec animations réduites). Le nom du hero plafonne à `--text-display-fit` (17vw, sans effet à
100 %) : seule exception à l'agrandissement, il passe de 40 à 54 px sur 320 px au lieu de 80, mais il est déjà le plus
grand texte de la page et ne se coupe jamais au milieu d'un mot. Sous 16rem de conteneur (texte agrandi ; 17,5rem à
100 % sur 320 px), le terminal du Profil passe sur une colonne, resserre ses marges et coupe ses mots à la syllabe
(`hyphens: auto`), et le nom d'un domaine du graphe des compétences passe
sous son code. L'e-mail ne se coupe qu'avant « @ », puis, si le domaine ne tient pas seul sur une ligne, avant son dernier « . »
(« @mathieubardey » / « .fr ») ; jamais « contact@mathieubardey » / « .fr ». À 200 % sur 320 et 360 px,
« @mathieubardey » seul mord sur la gouttière sans sortir de l'écran, plutôt que de se couper au milieu du nom. Un test le vérifie à 130 et 200 %, en FR et en EN : rien hors de
l'écran, rien hors de son cadre (terminal, fiche, bouton).

**Séparateur « · »** : le glyphe d'Overpass n'a pas de chasse et celui d'Instrument Sans presque pas ; un séparateur
entre deux éléments d'une ligne est dessiné en CSS (point plein de 0,25em, marges de 0,55em : `--sep-dot`, `--sep-gap`, `--sep-opacity`), lu comme une
virgule. Il ne finit ni n'ouvre jamais une ligne : c'est la **ligne à séparateurs** (`.dots`, `main.css`), où les
parties se replient comme des mots et où chacune, la première comprise, porte son point dans une marge à sa gauche que
la ligne rogne (`overflow-x: clip`) ; le point d'une partie qui ouvre une ligne disparaît. Méta et badge du hero,
intitulé et entreprise d'un poste, pied de page. Pour une liste (`ul`), la **liste à séparateurs** (`.dots-list`)
applique le même principe en un seul élément, rogné par `clip-path` ; un élément passe à la ligne entier et ne se
coupe que s'il est plus long que la ligne (taille de texte agrandie) : stack du hero,
technologies d'un domaine dans la liste des compétences (sous 48em). Dans l'accroche du hero, chaque partie prend sa
ligne, sans point. Aucune exception.

**The Machine Voice Rule.** Le mono est réservé à ce qu'une machine écrirait ou lirait : commande, réponse, chemin,
stack, date. Jamais pour un titre ou une phrase. Le terminal du Profil est une sortie de commande façon neofetch :
il est donc entièrement en mono (invite, commande, clés et valeurs courtes), et les phrases restent dehors, en body.

## Layout

- **Conteneur** : 1240 px au plus (`--layout-max`), gouttières fluides clamp(20 px → 40 px), écart entre sections
  clamp(96 px → 120 px) (`--section-gap`), au-dessus de chaque section seulement : jamais doublé entre deux
  sections. Au moins 1,5 fois le plus grand écart interne (`--space-8`, 64 px), pour que la jonction se lise même
  sur mobile. Le hero n'a donc ni marge en bas ni hauteur imposée : l'ouverture du Profil suit à `--section-gap` et
  paraît au pied du premier écran dès qu'il est assez haut ; Contact,
  la dernière section, garde l'écart aussi en dessous, avant le pied de page.
- **Grille du plan** : module de 24 px (`--space-5`). Stations, segments et étiquettes s'y calent ; les lignes sont
  verticales, les bandes horizontales, et un changement de colonne se fait par un coude à 45° de rayon `--line-elbow`
  (12 px). Deux stations d'une même ligne sont à 48 px au moins (`--station-gap`). Aucun texte libre hors grille.
  Exception : sous 40em, les voies du plan Produits sont fluides (elles se partagent la largeur).
- **Points de rupture** : 30em (480 px, sm), 48em (768 px, md), 64em (1024 px, lg), 80em (1280 px, xl), toujours en
  em : ils suivent la taille de texte du navigateur (à 200 %, un écran de 1280 px prend la mise en page tablette au lieu
  de déborder, WCAG 1.4.4). Les px cités dans ce document valent à la taille de texte par défaut. Le plan de la
  section Produits a en plus ses paliers propres (40em ; 37,5em de haut pour le plan collé).
- **Cibles tactiles** : 44 px au minimum (`--tap-min`), aussi pour les ancres de navigation et les stations.
- **Superposition** : `--z-base` 0, `--z-raised` 1, `--z-header` 10, `--z-overlay` 20, `--z-skip` 30.

### Sections
Chaque section s'ouvre par un numéro de station et le nom de la section en label (celui de la navigation, sauf Méthode qui n'y figure pas : sous 1024 px,
la rangée des ancres ne suit pas, l'ouverture dit où l'on est) et une ligne de requête mono, puis un titre-affirmation
(exception : le Profil, dont le terminal affiche déjà la commande sous le titre, n'a pas de ligne de requête). La
ligne de requête est de la signalétique : `aria-hidden="true"`, traduite dans `src/i18n/fr.js` et `en.js`, jamais
présentée comme un appel réel. Seule exception, Contact avec son formulaire : `POST /api/contact` est la requête que le
formulaire envoie vraiment, sans statut à l'ouverture (le statut réel s'affiche sous le bouton d'envoi). Une commande
(Parcours, Méthode, et Contact sans formulaire) remplace la requête HTTP : l'invite `$` en papier
atténué, puis la commande en papier, sans couleur de couche ni statut. Le gabarit est un composant,
`SectionOpener.vue` (numéro, requête ou commande facultative).
| N° | Section | Requête (signalétique) | Contenu |
|---|---|---|---|
| 01 | Accueil | aucune | nom, rôle, stack, CTA ; titre cinétique et graphe des compétences |
| 02 | Profil | aucune (l'invite du terminal porte `whoami`) | terminal façon neofetch : remplace « À propos » et la bande de chiffres (voir Profil) |
| 03 | Produits | `GET /produits` | plan du réseau, quatre boutons de ligne, quatre fiches produit |
| 04 | Parcours | `git log --graph` | frise des emplois et des produits à l'échelle des années, puis un commit par poste de 2004 à aujourd'hui, formations |
| 05 | Méthode | `claude /feature "section Méthode"` | circuit d'une feature : une ligne qui change de voie entre moi et les agents (pas d'ancre dans la navigation) |
| 06 | Contact | `POST /api/contact` (`mail --to` sans formulaire) | formulaire de contact, ligne e-mail, canaux en icônes (CV, LinkedIn, GitHub) |
| — | Pied de page | aucune | une ligne « © année Mathieu Bardey · Bordeaux, France » |

### Premier écran mobile (< 768 px)
Tout tient sans défilement dans `100svh − --header-height`, vérifié à 360 × 640 :
| Ordre | Élément | Style |
|---|---|---|
| 1 | Nom | display |
| 2 | Rôle visé | title |
| 3 | Stack | mono, deux lignes au plus, liste à séparateurs (aucun « · » en bout de ligne) |
| 4 | « 21 ans · Bordeaux ou full remote · CDI » (années calculées depuis 2005) | body-sm, paper-muted |
| 5 | Badge de disponibilité | label |
| 6 | « Contact » (principal) et « CV (PDF) » (secondaire), côte à côte | ui |

Le titre cinétique et la liste des domaines viennent après. Un test Playwright vérifie la présence et la visibilité de
ces six éléments dans le premier écran ; il s'ajoute avec la refonte du hero.

### En-tête
- Fond encre opaque, filet bas en ink-line, hauteur `--header-height` (64 px), `position: sticky`.
- Une seule rangée sticky : nom (title), lien CV, sélecteur FR/EN au bord droit. Le nom n'apparaît qu'une fois le H1 du hero passé
  sous l'en-tête (fondu `--duration-quick`) : il n'est jamais deux fois à l'écran.
- Ancres : dans la rangée au-dessus de 1024 px ; en dessous, une seconde rangée, non sticky, qui défile horizontalement
  quand elle ne tient pas (taille de texte agrandie) ; sous 480 px, les quatre ancres se répartissent sur la largeur et
  tiennent jusqu'à 320 px. Le libellé de la première ancre est sur la gouttière, comme le contenu dessous.
- **Contact sous 1024 px** : la rangée des ancres ne suit pas ; un bouton « Contact » (ui, plein papier, texte encre,
  `--radius-sm` : le style du CTA principal, l'action principale à côté du CV encadré) entre donc dans la rangée sticky, juste avant le CV (la paire principal / secondaire
  du hero), en même temps que le nom et du même fondu. En haut de page, le CV reste ainsi collé à la langue, au bord :
  aucun trou entre les contrôles visibles.
  Masqué, il garde sa place : rien ne bouge à son arrivée. Sous 480 px, le nom passe sur deux lignes (« Mathieu » /
  « Bardey ») pour que nom, Contact, langue et CV tiennent jusqu'à 320 px, sans troncature ; sous 360 px, les marges intérieures
  et les écarts se resserrent, surtout ceux de Contact : le CV garde ses 44 px de large. Son anneau de focus passe à l'extérieur, sur l'encre.
- **Taille de texte agrandie** : la rangée complète demande 19,6rem. Quand elle manque de place (requêtes de conteneur
  en rem), elle cède un élément à la fois plutôt que de déborder ou de tronquer : d'abord le nom (sous 19,75rem ; le H1
  du hero le donne ; Contact retrouve ses marges), puis le CV (sous 16rem ; le hero et la section Contact le gardent),
  puis Contact, l'action principale, en dernier (sous 13rem ; la rangée des ancres le garde). La langue reste toujours.
  Réduite à la langue (sous 13rem, soit 320 à 416 px de large à 200 %), la barre ne colle plus : elle défile avec la
  page au lieu de prendre 128 px d'écran pour deux boutons. La barre ne pouvant pas se requêter elle-même, c'est `#app`
  (conteneur `page`, même largeur) qui porte la requête ; `--header-offset` (marge des ancres sous l'en-tête collant)
  y tombe à 0. La rangée des ancres qui défile se fond au bord, du côté où elle dépasse.

### Plan sur mobile
Le plan garde sa topologie : bandes horizontales, lignes verticales. Sous 40em (640 px), les têtes de bande passent à
leur code (UI, API, IA, DATA, PAY), les noms de station disparaissent (ils sont dans les fiches) et les quatre voies se
partagent la largeur (48 px au moins, `--plan-lane` au plus). Chaque ligne y porte sa **lettre** (N, S, H, C : la
première lettre du produit), pastille neutre `--line-letter` en tête de voie et dans son bouton, comme l'indice d'une
ligne de métro : sans couleur de produit, pleine papier quand la ligne est allumée. Les fiches s'ouvrent sous le plan,
jamais par-dessus.

**Hero** : sous 48em, le graphe devient une liste, un domaine par rangée (anneau, code, nom, chevron), ses
technologies dessous ; le détail d'un domaine s'ouvre en accordéon sous sa rangée (titre seulement lu : la rangée
porte déjà code, nom et couleur).

## Elevation & Depth

Le système est plat. La profondeur vient d'une seule surface relevée (encre relevée et filet d'un pixel).

### Shadow Vocabulary
- Aucune ombre.

### Named Rules
**The Flat Plan Rule.** Pas d'ombre, de flou d'arrière-plan ni de lueur sur les fiches, boutons ou panneaux. Un élément
se distingue par sa surface (ink-raised), son filet ou sa couleur de couche, jamais par une ombre.

## Shapes

Formes de signalétique : rectangles à angles à peine adoucis pour ce qu'on touche (4 px : CTA, tags), fiches et
terminal à 10 px, cercles et capsules pour les stations et les badges seulement. Trois rayons en tout : aucun autre.
| Token | Valeur | Usage |
|---|---|---|
| `--station` | 12 px | station simple : cercle, trait 3 px |
| `--station-interchange` | 18 px | correspondance : capsule |
| `--stroke-line` | 3 px | ligne au repos |
| `--stroke-line-active` | 5 px | ligne sélectionnée (second tracé) |
| `--stroke-active` | 2 px | soulignement d'ancre active, filet de sélection |
| `--underline-offset` | 0.2em | décalage du soulignement d'un lien texte |
| `--line-elbow` | 12 px | rayon des coudes à 45° |
| `--dot-tag` | 0.5rem | pastille de couche dans un tag |
| `--dot-transit` | 0.375rem | requête en transit |
| `--scene-height` | clamp(26rem, 100svh − 19rem, 34rem) | fenêtre de la scène en volume du hero : sous le titre, elle tient dans l'écran d'un portable 1366 × 768 |
| `--scene-legend` | 18rem | colonne de la légende d'un domaine arrêté, posée sur la scène (marges comprises), à droite dès 47rem de scène |
| `--scene-legend-bg` | encre à 90 % | fond de la légende : la scène passe derrière, à peine visible (les liens ne barrent pas son titre) |
| `--scene-bleed` | 0 ; dès 80em (100vw − `--layout-max`) / 2 + `--layout-gutter` | débord de la scène à droite de la colonne, jusqu'au bord de la fenêtre |
| `--scene-focus` | (100 % − `--scene-bleed`) / 2 | point de fuite : milieu de la colonne, hors débord ; pour un domaine arrêté, l'objectif glisse d'une demi-légende (`translate`) |
| `--text-kinetic` | clamp(1.5rem, 1.2rem + 1.1vw, 2rem) | titre cinétique du hero, un cran sous headline |
| `--scene-perspective` | 820px | perspective de la scène |
| `--scene-hub` / `--scene-sub` | 1.625rem / 1rem | anneau d'un moyeu / du sous-moyeu des agents (à distance 0) |
| `--text-scene-hub` / `--text-scene` | 1.4375rem / 0.875rem | code d'un moyeu / libellé d'une technologie (à distance 0) |
| `--stroke-scene` / `--stroke-scene-major` | 1.5px / 2.5px | rayon d'un moyeu / lien entre domaines (rubans croisés) |
| `--scene-lift` | 18px | libellés avancés vers la caméra, par-dessus les liens ; anneaux et points de moitié |
| `--scene-halo` | halo d'encre 2 / 4 / 6 px | cerne des libellés de la scène, à la place d'une plaque : les liens derrière s'effacent autour des lettres |
| `--scene-fog` / `--scene-fog-min` | 950 / 0.12 | brume : profondeur (px) où l'opacité tombe à son minimum |
| `--scene-fog-min-overview` | 0.4 | plancher de brume en vue d'ensemble : le domaine du fond (DATA) reste lisible |
| `--scene-floor-line` | paper-faint à 60 % | grille du sol sous la scène |
| `--scene-lens` | 820 | perspective sans unité (`--scene-perspective` en découle) : calcul de la taille des codes en vue d'ensemble |
| `--scene-overview-code` | 0.85 | vue d'ensemble : codes à cette part de `--text-scene-hub`, tous à la même taille à l'écran |
| `--scene-floor-edge` | 35 % | part de chaque ligne du sol fondue à chacun de ses bouts |
| `--scene-near` / `--scene-near-fade` | 520 / 200 | ce qui frôle la caméra s'efface (px) |
| `--scene-dim` / `--scene-dim-zoom` | 0.55 / 0.12 | domaines que la caméra ne regarde pas : visite / zoom |
| `--scene-dim-label` | 0.35 | × `--scene-dim` : technologies des domaines non regardés pendant la visite (texture de profondeur ; pleines en vue d'ensemble) |
| `--scene-tilt-yaw` / `--scene-tilt-pitch` | 8deg / 6deg | inclinaison maximale vers la souris |
| `--scene-drift-yaw` / `--scene-drift-pitch` | 3deg / 1.5deg | respiration au repos (amplitude) |
| `--logo-height` | 1.5rem | logo de produit, hauteur maximale |
| `--portrait` | calc(7lh + `--space-2`) | portrait du Profil en large : hauteur du bloc neofetch |
| `--portrait-sm` | 4lh | portrait du Profil en étroit, à côté du nom |
| `--cursor-width` / `--cursor-height` | 1ch / 1.2em | curseur bloc du terminal |
| `--term-glyph` / `--term-glyph-sm` | 10 px / 8 px | pictos de la barre de titre du terminal du Profil / croix de l'onglet |
| `--term-control-gap` | `--space-6` | écart entre réduire, agrandir et fermer |
| `--measure` | 32em | largeur maximale du texte courant (65 à 75 caractères), y compris la consigne du plan et le détail d'un domaine du hero |
| `--text-display-fit` | 17vw | plafond du nom du hero : il tient sur un téléphone à 200 % de taille de texte (sans effet à 100 %) |
| `--measure-title` | 24ch | largeur maximale d'un titre de section ou de l'accroche du hero |
| `--terminal-max` | 48rem | largeur maximale du terminal du Profil quand il passe sous le titre |
| `--media-max` | 60rem | cas d'étude : largeur maximale d'une galerie de captures |
| `--shot-phone-max` | 15rem | cas d'étude : largeur maximale d'une capture de la web app (trois vignettes côte à côte) |

## Components

### Navigation
- **Style** : en-tête encre opaque, filet bas en ink-line, nom en title, ancres en ui.
- **Ancres** : `display: inline-flex`, `align-items: center`, `min-height` et `min-width` à `--tap-min`.
- **États** : repos papier atténué ; survol papier (`--duration-instant`) ; ancre courante soulignée de
  `--stroke-active` en papier et `aria-current="true"`.

### Lien d'évitement
Premier élément focusable de la page : « Aller au contenu ». Hors écran au repos, visible au focus en haut à gauche,
style CTA principal, `z-index: var(--z-skip)`.

### Sélecteur de langue
Deux liens FR / EN en label ; la langue courante en papier avec `aria-current="true"`, l'autre en papier atténué.
Chacun fait 44 × 44 px au moins. Le changement de langue garde la position de défilement et s'écrit dans l'adresse
(`?lang=en`, l'ancre conservée) : un lien copié ouvre la même langue. Au chargement, l'ordre est : `?lang=` de
l'adresse, puis le dernier choix, puis la langue du navigateur ; une adresse sans paramètre reste telle quelle.
`index.html` déclare une adresse par langue (`hreflang` fr, en, et `x-default` sans paramètre). Limite connue : le
HTML servi est le même pour les deux adresses ; titre, description et `lang` passent en anglais au chargement (JS),
mais l'aperçu d'un lien `?lang=en` (LinkedIn, messageries, qui n'exécutent pas le JS) reste en français.

### CTA (boutons)
- **Forme** : rectangle à 4 px, hauteur minimale 44 px, padding `--space-3` × `--space-5`, libellé en ui.
- **Principal** : fond papier, texte encre (14,4:1). Survol : fond paper-hover (10,5:1). Pressé : fond paper-muted.
- **Secondaire** : fond encre, bordure 1 px papier effacé, texte papier. Survol : bordure papier. Pressé : fond
  ink-raised.
- **Désactivé** : évité ; s'il le faut, texte paper-faint, bordure ink-line, `aria-disabled="true"`.
- **Focus** : `outline: var(--focus-ring)` décalé de `--focus-offset`, sur tous les éléments interactifs.
- Un écran porte au plus un CTA principal.

### Lien texte
Papier, souligné d'un trait de 1 px décalé de 0,2em ; survol : soulignement en `--stroke-active`. Un lien visité garde
la même couleur. Un lien externe annonce sa destination dans son libellé (« GitHub », « CV (PDF) »).
**CV** : le PDF s'ouvre dans un nouvel onglet (`target="_blank"`, jamais `download` : on le lit, puis on l'enregistre),
et chaque lien l'annonce, « 1 page » et « nouvel onglet » compris (en-tête : `aria-label` ; hero : complément
`sr-only` ; Contact : « Ouvrir le PDF (1 page) »). Un test vérifie que le PDF fait bien une page.

### Tags
- **Style** : texte label en papier atténué, bordure 1 px ink-line, fond transparent, 4 px de rayon.
- **Couche** : un tag peut porter une pastille `--dot-tag` dans la couleur de sa couche, suivie de son code
  (UI, API, IA, DATA, PAY) ; le texte reste neutre.
- **Centrage** : Overpass place ses glyphes haut dans la boîte de ligne. Les libellés en capsule ou en bouton (tags du
  hero, boutons du hero, CTA, ancres, Contact et CV de l'en-tête, badge de disponibilité) rognent leur ligne aux capitales (`text-box: trim-both cap alphabetic`, sous `@supports` quand le padding
  change) pour un centrage vertical au pixel ; un bouton flex porte ce rognage sur un `<span>` intérieur.

### Badge de disponibilité
Capsule à bordure 1 px ink-line, fond transparent : pastille `--dot-tag` en status-ok suivie du texte en label papier
(« Disponible »). Jamais la pastille seule. Sous 360 px, une partie par ligne (« Disponible immédiatement » / « CDI »,
sans « · ») : la capsule épouse la plus longue.

### Terminal
Le terminal porte du contenu réel, pas un décor ni une démonstration.
- **Forme** : encre relevée, filet 1 px, rayon 10 px, padding 16 × 24 px, texte mono.
- **En-tête** : pas de pastilles de fenêtre ni de label « exemple simulé » (exception : la barre façon Windows Terminal
  du terminal du Profil, voir Profil).
- **Coloration neutre** : `$` en papier atténué ; commande en papier ; sortie en papier atténué ; clés en papier atténué,
  valeurs en papier. Aucune couleur de couche dans le code ; seule la commande du Profil prend `term-command`.
- **Curseur** : bloc papier ; clignote en `--duration-blink`, absent avec animations réduites.
- **Contenu** : uniquement des données réelles du portfolio (poste, stack, dates, produits), jamais de chiffre inventé.
- **Accessibilité** : `role="region"` et un nom (voir Profil) ; le texte est lisible tel quel par un
  lecteur d'écran, sans animation de frappe.

### Profil (`whoami`)
Un terminal réaliste, façon `neofetch`, lisible par un recruteur en cinq secondes : le portrait en guise de logo, des
clés courtes et leurs valeurs alignées. Son contenu est réel : ce n'est pas une démonstration.
- **Ouverture** (gabarit des sections 02 à 06, sans ligne de requête) : une station (cercle `--station`, trait
  `--stroke-line` papier effacé) suivie de son numéro en label papier atténué et du nom de la section en label papier
  (capitales), sur un filet ink-line qui court jusqu'au
  bord du conteneur ; puis directement le titre-affirmation en headline : `whoami` n'apparaît qu'une fois, dans
  l'invite du terminal. Station, numéro et nom sont `aria-hidden`. Titre : « Je conçois, je livre et je fais tourner des produits entiers. »
- **Forme** : surface, filet et rayon du terminal ; tout en mono, à `--text-terminal` (14 → 16 px), interligne
  `--leading-mono`. Barre de titre façon Windows Terminal, sur une bande d'encre : à gauche, un onglet actif
  « terminal » (surface de l'écran, coins `--radius-sm` en haut, il s'y fond sans filet) avec l'icône d'invite `>_` et
  sa croix de fermeture ; puis nouvel onglet `+` et menu `⌄` (masqués sous 34rem de terminal) ; à droite, réduire,
  agrandir, fermer, espacés de `--term-control-gap` et centrés sur toute la hauteur de la barre (resserrés sous 20rem
  de terminal pour rester dans le cadre à 320 px). Pictos en SVG d'un seul trait de 1 px, `--term-glyph` (10 px),
  papier atténué ; rien n'est cliquable. Le chemin n'y est pas répété : l'invite le porte. Jamais de pastilles macOS,
  jamais « exemple simulé ». Nom accessible du terminal :
  « Profil » (`role="region"`, `aria-label`). La barre et les invites sont `aria-hidden`.
- **Écran**, de haut en bas :
  - l'invite `mathieu@bordeaux:~$` (papier atténué) suivie de la commande `whoami` en `term-command`, le jaune pâle
    de PowerShell ;
  - le bloc neofetch : le portrait à gauche ; à droite, le nom en papier, souligné d'autant de tirets que de lettres
    (papier effacé), puis une liste `dl` de clés en minuscules (papier atténué) et de valeurs (papier), alignées en
    colonne : rôle ; expérience (« 21 ans, depuis 2005 », tirés de `config.careerStart`) ; livrés (« 4 produits
    grand public ») ; périmètre (« Mobile, back, cloud, IA » : l’étendue, pas « seul responsable technique », dit une fois sous chaque poste du Parcours) ; membres (« 3M+ HugAvenue, 1M+ Chichou », chiffres
    de PRODUCT.md, sans espace : en mono, une insécable prend une cellule entière). Chaque valeur tient sur une ligne
    à partir de 1024 px. Lieu, contrat et disponibilité n'y figurent pas : le premier écran du hero les donne déjà.
    Ni accolade, ni JSON, ni deux-points après la clé. Pas de gras : le mono n'est embarqué qu'en 400 (budget des
    polices) ; l'emphase vient du contraste clé atténuée / valeur papier ;
  - l'invite suivante, en attente, avec le curseur (voir Terminal) : bloc papier qui clignote en `--duration-blink`
    seulement quand le terminal est à l'écran, absent (`v-if`) avec animations réduites.
- **Étroit** (requête de conteneur, terminal sous 34rem) : portrait (`--portrait-sm`, 4 lignes) à côté du nom et de
  ses tirets, puis les clés en pleine largeur, chacune au-dessus de sa valeur : à 360 × 640, après le saut d'ancre,
  la première valeur est dans le premier écran. **Large** : portrait (`--portrait`) à gauche, de la hauteur exacte du
  nom, des tirets et des cinq clés (7 lignes + `--space-2`, en unité `lh`) ; clés et valeurs en deux colonnes
  (`subgrid`). Rayon `--radius-sm`, plus petit que celui du terminal.
- **Sous le terminal** : deux paragraphes body au plus, en papier atténué, repris d'« À propos » : la jonction
  produit, technique et exploitation ; l'usage encadré de l'IA (relire, tester, valider). Mesure `--measure`. Le
  second finit par un lien texte vers la section Méthode (« Exemple : comment ce site est développé. », `#methode`) :
  le Profil affirme, la Méthode prouve ; c'est l'entrée de cette section, absente de la navigation.
- **Mise en page** : empilée (titre, terminal jusqu'à `--terminal-max`, paragraphes) jusqu'à 1023 px, l'ouverture à
  `--space-5` du titre. À partir de 1024 px, `--space-7` entre l'ouverture et le titre / le haut du terminal. De
  1024 à 1279 px, le terminal prend toute la largeur et les deux paragraphes passent côte à côte. À partir de
  1280 px, la grille 5/7 du hero : titre et paragraphes sur 5 colonnes, terminal sur 7, calé en haut sur le titre.
- **Portrait** : `public/img/photo.webp`, sans filtre ni ombre, dans le terminal comme le logo de neofetch ; décoratif
  (`alt=""`), puisque le nom le suit immédiatement.
- **Ancre** : `#profil`, « Profil » dans la navigation.
- **Fusion** : remplace la section « À propos » et la bande de chiffres. Rien n'est perdu : « 2005 » passe dans la
  ligne d'expérience, « 4 produits » et « 3 M+ » dans la sortie, le portrait et deux paragraphes restent ; le reste
  d'« À propos » est abandonné.

### Requête API
- **Ligne de requête** : badge de méthode en label (`GET`) dans la couleur de la couche visée, seul élément coloré ;
  chemin en mono papier ; statut `200 OK` en status-ok, toujours avec le mot. Aucune durée affichée : une durée simulée
  serait un chiffre inventé.
- **Réponse** : bloc JSON en mono sur encre relevée, même coloration neutre que le terminal.
- **Mention** : aucune. Le site n'a aucune démonstration : les lignes de requête sont une signalétique, jamais
  présentées comme un appel réel (exception : `POST /api/contact`, voir Formulaire de contact), et le mot « simulé »
  n'apparaît nulle part.

### Bloc de code
Pour les dépôts GitHub publics et tout extrait : même surface et même coloration neutre que le terminal, sans invite.
Défile horizontalement au-delà de 60 caractères.

### Ligne de liens GitHub
Juste au-dessus, sous les fiches (`--space-7`), le bouton « Lire le cas d'étude noov.ai » (CTA secondaire, libellé rogné
aux capitales) mène à `cas-etude-noov.html` ; la ligne GitHub le suit à `--space-5`.

En bas de la section Produits, en body-sm papier atténué : le libellé « Code public sur GitHub, en TypeScript : »,
puis un dépôt par ligne (liste) : son nom en lien texte (44 px de cible, jamais coupé sur son tiret, sauf plus long que la ligne à taille de texte agrandie) et ce qu'il fait,
repris de sa description GitHub, sans parenthèses. Sous 40em, la description passe sous le nom et lui colle (remontée de
l'air de la cible) ; les dépôts sont séparés par `--space-3`. À partir de 40em, deux colonnes alignées (nom, puis
description). Un lien GitHub équivalent (bouton-icône) figure dans Contact.

### Fiche produit (carte produit)
Les quatre produits ont exactement la même anatomie, du plus récent au plus ancien : noov.ai, Spreedl, HugAvenue,
Chichou. Tous sont arrêtés ; aucun n'est présenté comme en ligne.
- **Forme** : encre relevée, filet 1 px, rayon 10 px, padding 24 px, texte body-sm.
- **Contenu, dans l'ordre** : nom (title, obligatoire) ; ligne mono `période:` et `rôle:` ; ligne mono `stack:` (les
  couches du produit sont sur le plan, pas répétées dans la fiche ; valeurs en ligne à séparateurs, repliées sous
  elles-mêmes, ou sous la clé quand la place manque) ; trois faits en body-sm (même nombre à un près pour les
  quatre fiches), pris dans PRODUCT.md (« Evidence on Hand »).
- **Logo** : aucun (décision de Mathieu) : celui de Chichou n'a pas de couche alpha et ceux de Spreedl et HugAvenue
  répètent le nom déjà en title ; sans logo, les quatre fiches gardent exactement la même anatomie.
- **Sélection** : la ligne du produit s'allume sur le plan ; la fiche gagne un filet supérieur de 3 px en papier et
  `data-selected="true"`. Le filet se trace de gauche à droite (`--duration-base`) quand la fiche
  choisie arrive à l'écran (`data-arrived`, une fois par choix, pas à chaque passage) : au plus tard de la fin du
  tracé de la ligne (`--duration-slow` après le choix) et de son arrivée plus `--duration-base` (délai posé par le
  script, `--rule-delay`). Il ne couvre que le haut de la
  fiche (hauteur `--radius-md`), jamais son texte ; il s'efface d'un
  fondu `--duration-quick`. Animations réduites : fondu seul. Aucune fiche n'est sélectionnée au chargement, sauf si l'adresse vise une fiche. Un lien vers
  une fiche (`#produit-<id>` : nom d'un produit du Parcours, requête sous le plan, adresse partagée) choisit sa ligne,
  sans bascule : fiche et ligne allumées ont une seule source.
- **Cas d'étude** : aucune fiche ne porte de lien vers lui ; il est sous les fiches (voir Ligne de liens GitHub). La
  fiche noov.ai garde la même anatomie et la même taille que les trois autres, sans capture sur l'accueil.
- **Interdit** : capture d'écran (elles sont dans le cas d'étude), lien vers un produit en ligne, chiffre absent de PRODUCT.md.

### Station (nœud d'architecture)
- **Simple** : cercle de 12 px, fond encre, trait de 3 px. Au repos : trait papier effacé, libellé label papier atténué.
  Active : trait dans la couleur de sa couche, libellé papier.
- **Correspondance** : capsule de 18 px quand plusieurs lignes s'y croisent sur une même bande. Elle signifie « même
  technologie sur deux produits ». Elle n'est dessinée que sur le plan Produits, où une légende discrète l'explique sous
  les voies : un pictogramme miniature (capsule de `--space-2` entre deux rails de `--stroke-hair`) suivi de « Même
  technologie sur deux produits », texte au plancher de 13 px (`--text-label`, Instrument Sans) en papier atténué
  (`aria-hidden`). L'équivalent texte est dans la bande concernée : « Même technologie sur deux produits : Node.js
  pour noov.ai et Spreedl, PHP pour HugAvenue et Chichou ». Active : seule la station de la ligne choisie s'allume, en
  station simple dans le bout de la capsule (voir Plan du réseau › Sélection d'un produit).
- **Interaction** : sur le plan Produits, la station reste du dessin (`aria-hidden`) : sous 40em, les voies de 48 px ne
  laissent pas la place à seize cibles de 44 px. C'est la tête de bande qui ouvre le domaine dans le hero.

### Plan du réseau (composant signature)
- **Topologie** : cinq bandes horizontales (UI en haut, puis API, IA, DATA, PAY) séparées par un filet ink-line ;
  quatre lignes verticales, une par produit, de gauche à droite du plus récent au plus ancien. Une station n'est
  dessinée que là où le produit utilise la couche.
- **Matrice produit × couche** (validée par Mathieu ; les faits chiffrés sont dans PRODUCT.md) :
  | Couche | noov.ai (2025 – 2026) | Spreedl (2019 – 2024) | HugAvenue (2011 – 2021) | Chichou (2005 – 2012) |
  |---|---|---|---|---|
  | UI | Flutter | Android natif (Java), site vitrine | apps iOS et Android (Delphi), web PHP | web PHP / Smarty |
  | API | Node.js / Express sur Cloud Run, WebSocket | Node.js / Express sur Cloud Run, WebRTC (TURN / STUN) | PHP, framework maison | PHP |
  | IA | LLM multi-fournisseurs | | | |
  | DATA | Google Cloud, Firebase, Pub/Sub, BigQuery, MySQL | Google Cloud, Firebase, Pub/Sub, BigQuery, MySQL | LAMP : Apache load-balancés, MySQL répliqué, Redis | LAMP : Apache load-balancés, MySQL répliqué, Redis |
  | PAY | Stripe, Play Billing, in-app iOS | Play Billing, Stripe | Play Billing, in-app iOS, Datatrans, Be2bill, HiPay | ClickandBuy, Datatrans, HiPay mobile |

  Le libellé d'une station est sa technologie principale (la première de la case) ; le détail va dans la fiche
  produit. Aucune station n'est inventée. La ligne noov.ai traverse la bande IA parce que c'est un fait, sans autre
  mise en avant. Le visiochat Flash de Chichou est un fait de sa fiche, pas une station.
- **Correspondances** : deux lignes voisines dont les stations d'une même bande portent le même libellé (la première
  technologie de la case) se rejoignent par une station de correspondance (capsule horizontale qui relie les deux
  lignes). Les autres technologies partagées ne créent pas de correspondance. Le plan raconte ainsi deux époques :
  Google Cloud et Node.js pour noov.ai et Spreedl, LAMP et PHP pour HugAvenue et Chichou. Les correspondances sont
  limitées à API et DATA (décision de Mathieu) : en PAY, Spreedl et HugAvenue gardent chacune leur station « Play
  Billing », sans capsule, pour ne pas brouiller ces deux époques. Sources uniques : les stations de chaque produit dans
  `products.items[].stations` (`src/i18n/fr.js`, `en.js`) ; correspondances et couleurs dans
  `src/data/network.js`.
- **Au repos** : lignes en papier effacé (3 px), stations au repos, aucun produit sélectionné, jusqu'à l'arrivée sur
  le plan : quand sa moitié est à l'écran (ou qu'il occupe la moitié de la fenêtre), noov.ai (la première ligne) est
  choisi de lui-même, une seule fois (sauf si un lien vers une fiche a déjà choisi), sur toutes les largeurs. Ensuite,
  une ligne reste toujours choisie. Sans plan collé, la réponse qui s'ouvre alors sous le plan ne fait pas sauter les
  fiches à l'écran quand on arrive par le bas (la page est recalée d'autant).
- **Sélection d'un produit** : par quatre boutons de ligne (nom du produit, `aria-pressed`) au-dessus du plan. Sa ligne
  s'allume par un second tracé de 5 px en papier ; les autres lignes restent effacées. Le tracé descend du haut de la
  bande UI à la station PAY en `--duration-slow`, à vitesse constante, bande après bande (`--b`, durée d'une bande
  calculée sur leur nombre) ; sous 40em, la tige entre la lettre et la bande UI s'allume d'un fondu. Chaque station
  prend sa couleur de couche quand le tracé atteint le milieu de sa bande, et la requête en transit ne part qu'à la fin
  du tracé. Le retour au repos est un fondu `--duration-quick`, sans délai. Animations réduites : le tracé et les
  couleurs arrivent en fondu, sans délai. Dans une correspondance, seule la station de la ligne choisie s'allume :
  une station simple (`--station`, 12 px, trait 3 px de la couleur de la couche) apparaît en fondu, centrée sur sa voie
  dans le bout de la capsule ; la capsule et l'autre ligne restent au repos. Le diamètre des stations allumées reste
  ainsi le même tout le long de la ligne. Un second appui ne rend pas le plan au repos : il ramène la fiche (plan
  collé). La fiche produit et la requête
  `GET /produits/<id>` s'ouvrent à côté (dessous en mobile).
- **Section Produits** (`#produits`, « Produits » dans la navigation, entre Profil et Parcours) : ouverture, titre,
  une phrase d'introduction (body, papier atténué), puis le plan et les fiches.
  - Paliers en **em** (le plan est en rem) : avec une taille de texte agrandie dans le navigateur, le plan ne déborde
    jamais de sa colonne.
  - À partir de 40em : bandes de `--plan-band` (72 px, trois modules) ; voies de `--plan-lane` (7rem) et queue de
    `--plan-tail` (4,5rem) pour le nom de la dernière station ; les filets de bande s'arrêtent avec le plan. Le nom
    d'une station est à sa droite ; celui d'une correspondance, centré au-dessus de sa capsule, entre les deux voies.
    Les boutons de ligne sont posés au-dessus de leur voie, qui part de leur bord bas. À partir de 48em, la tête de
    bande (`--plan-head`, 8,5rem) nomme sa couche, code au-dessus du nom. La station UI de Spreedl s'appelle « Java ».
  - Sous 40em : bandes de 48 px, boutons en grille de deux colonnes au-dessus du plan, lettre de ligne (voir Plan sur
    mobile). La ligne part de sa tête (bouton ou lettre) et finit à la station PAY.
  - Avant les boutons, la consigne « Choisissez un produit : sa ligne s’allume sur le plan. Une couche (UI, API…) ouvre son détail en haut de page. » (body-sm, papier atténué),
    hors du plan collé. Sous le plan : la légende de la capsule, puis une ligne de requête qui garde sa hauteur
    (`--tap-min`) : au repos, la route `GET /produits/:id` (signalétique) ; ligne choisie, `GET /produits/<id> 200 OK`,
    dont le chemin est un lien texte vers la fiche. Son nom lu commence par le texte visible (WCAG 2.5.3) :
    « /produits/spreedl (fiche Spreedl) ». Dessous, ligne choisie : sous 40em, la réponse (les stations du produit,
    pastille, code et technologie, en label ; dessin, la bande porte l'équivalent texte) ; sans plan collé, un lien
    visible « Voir la fiche <produit> » (body-sm). La légende de la capsule y est calée à gauche, sous le plan.
  - Requête en transit : une station qui se déplace (`--station`, fond encre, trait de la couleur de la couche),
    visible sur le trait papier de la ligne allumée.
  - À partir de 80em : plan sur 7 colonnes, fiches en colonne sur 5. Si l'écran fait au moins 37,5em de haut (un
    portable 1366 × 768 compris), le plan reste collé sous l'en-tête (`sticky`). La fiche choisie au bouton se cale en
    haut, à côté de lui, son haut aligné sur celui du plan (défilement doux, instantané avec animations réduites ; le
    suivi ci-après se tait pendant ce défilement, pour ne pas choisir les fiches traversées). Faire défiler les fiches
    choisit la ligne de la fiche en haut : la dernière dont le haut a passé la ligne de lecture, au tiers de la hauteur
    utile sous l'en-tête et au plus à une demi-fiche (la plus courte) sous son haut calé, pour qu'une fiche calée reste
    choisie sur un écran très haut (la première tant qu'aucune ne l'a passée ; le suivi ne commence qu'après l'arrivée
    sur le plan). Sans plan collé, rien ne défile tout seul et le
    défilement des fiches ne change pas la ligne choisie (le plan n'est plus à l'écran). En dessous de 80em : plan, puis les fiches en grille (`--card-min`).
  - Code public : liens de 44 px de haut, un dépôt par ligne. Un lien qui ouvre un
    nouvel onglet le dit aux lecteurs d'écran.
  - Les stations y sont du dessin (`aria-hidden`) ; l'équivalent texte est dans chaque bande, juste après le lien de
    sa tête (« UI Interface mobile et web », puis « : Flutter (noov.ai), Java (Spreedl), … »).
  - Tête de bande : un lien texte (`#couche-<couche>`) qui ouvre le détail de son domaine dans le hero : le
    hero vient à l'écran (saut d'ancre, sans glissement), à plat la bande se cale sous l'en-tête ; une adresse
    `/#couche-<couche>` fait de même à l'arrivée. Activé au clavier, le focus passe au moyeu du domaine (à la souris ou au
    doigt il ne bouge pas) ; un second clic sur une couche déjà ouverte
    ramène seulement le hero à l'écran ; les clics avec modificateur restent au navigateur. Le panneau porte
    alors, sous le texte de l'étape, un lien « Retour au plan des produits » (body-sm papier atténué, souligné, cible
    `--tap-min`) qui ramène au lien d'origine (focus compris au clavier), jusqu'à la fermeture du détail. Il remplit la tête, marge comprise (48 px
    au moins de côté). Texte visible souligné : le code en papier sous 48em, le nom au-delà (le code repasse alors en
    papier atténué). Variante « lien de légende » : au repos, le soulignement est en papier effacé, pour que la légende
    ne passe pas devant les stations ; papier et `--stroke-active` au survol et au focus. Sous 48em, le nom est masqué
    à l'écran mais reste dans le nom du lien, qui finit par « (ouvre la couche en haut de page) ».
- **Accessibilité** : le dessin des lignes est `aria-hidden="true"` ; les boutons de ligne, les stations et la liste des
  fiches portent l'équivalent texte complet.
- **Requêtes en transit** : un point `--dot-transit` de la couleur de la couche parcourt la ligne active à vitesse
  constante (`--duration-travel` par segment, linéaire), seulement quand le plan est visible. Chaque bande a son
  point, qui ne se montre que pendant son segment (animation CSS décalée), absent (`v-if`) avec animations réduites.

### Hero (titre cinétique et graphe des compétences)
- **Composition grand écran** (≥ 80em, 1280 px) : grille de 12 colonnes, les deux colonnes alignées en haut ; texte
  sur 4 (nom en display dans le H1, rôle en title, stack, CTA), titre et graphe sur 8 ; la scène du graphe déborde à
  droite de sa colonne jusqu'au bord de la fenêtre (`--scene-bleed`), sans défilement horizontal, pour que le graphe
  respire sur les grands écrans. Le rôle reste en title : le titre cinétique (kinetic, un cran sous headline) est le
  seul second niveau. Sous 80em, titre et graphe viennent après les CTA, sur toute la largeur
  (à côté du texte, entre 1024 et 1280 px, le graphe serait trop étroit pour ses libellés).
- **Aucun produit** : ni icône, ni ligne, ni nom dans le titre ni dans le graphe (ils sont dans la section Produits) ;
  seules les phrases du détail d'un domaine (légende, liste) citent le produit où une technologie a servi.
- **Titre cinétique** : « Je construis » puis une réalisation par domaine, dans l'ordre des couches (FR : des apps
  mobiles et web ; des API temps réel ; des agents LLM en production ; des infras pour plus de 3 M de membres ; des
  abonnements et paiements in-app), en kinetic bold Overpass, soulignée (`--stroke-line`) dans la couleur du domaine.
  En vue d'ensemble (desktop), une sixième phrase dit tout le périmètre, « des produits de bout en bout » (EN :
  products end to end), soulignée à la couleur de l'API comme la méthode de la requête : la phrase de l'UI ne
  revient qu'avec la caméra sur l'UI.
  Les six phrases (vue d'ensemble et cinq réalisations) sont empilées dans la même cellule : la hauteur ne bouge pas. La sortante s'efface
  (`--duration-quick`), puis l'entrante arrive en fondu avec un glissement de `--space-2` (`--duration-base`) : jamais
  deux phrases l'une sur l'autre. Une réalisation reste `--duration-cycle` (4,2 s, le temps de lire le graphe) à
  l'écran. **En boucle** : vue d'ensemble (`--duration-rest`, 5 s, sa phrase au titre), puis les cinq
  réalisations, puis retour à la vue d'ensemble et à sa phrase, et le tour suivant. La vue d'ensemble
  d'entrée compte ses 5 s à partir de l'arrivée de la caméra. Dans la liste (sous 48em), pas de vue d'ensemble : les
  cinq réalisations s'enchaînent en boucle, chacune `--duration-cycle`. Le défilement
  s'arrête au survol ou au focus du graphe, hors écran (le graphe ; dans la liste, le titre), onglet masqué, quand un
  domaine est ouvert et sur demande : bouton « Pause » / « Lecture » ; la minuterie repart de zéro à chaque relance (le
  pas suivant attend une durée entière). Les deux libellés sont empilés dans la même cellule : le bouton garde la
  largeur du plus long, rien ne bouge autour quand il change ; bord en papier effacé (noms lus : « Pause du titre
  animé » / « Lecture du titre animé » : ils commencent par le libellé visible ; pas d'`aria-pressed` en plus).
  Lecteurs d'écran : la phrase entière, une fois ; le titre animé est `aria-hidden`.
- **Accroche** sous le titre, body-sm papier atténué : « Le développeur senior qui fait le lien entre le mobile, le
  back, le cloud et l'IA. » La polyvalence comme atout d'une équipe.
- **Scène en volume** (dès 48em ; `SkillGraph.vue`, géométrie dans `src/data/skills.js`) : le graphe est un seul
  objet rigide en CSS 3D, vu par une caméra. Aucun nœud n'est déplacé en JavaScript : la caméra est une transformation
  (cible, recul, lacet, tangage) portée par six propriétés CSS enregistrées (`@property`), que le navigateur anime ;
  rien ne peut trembler. Tangage positif : plongée. La caméra est toujours au-dessus du sol et regarde la scène d'en
  haut, jamais d'en dessous. Fenêtre de `--scene-height`, perspective `--scene-perspective`, bords fondus : le graphe
  peut sortir du cadre, on n'en voit pas tout à la fois. **Disposition** : l'API au cœur ; UI et PAY devant, l'IA en
  retrait, DATA au fond ; les agents entre l'IA et le visiteur. **Profondeur** : ce qui est loin est plus petit
  (perspective) et plus pâle (brume calculée en CSS pour chaque élément à partir de sa position et de la caméra :
  `--scene-fog`, `--scene-fog-min`) ; ce qui frôle la caméra s'efface (`--scene-near`). Un sol de plan est posé juste sous le graphe
  (`FLOOR` et `floorLines` de `skills.js`) : une grille de vraies lignes, des rubans couchés comme les liens
  (`--stroke-active`, `--scene-floor-line`), et non une texture. Vue en rasant, une texture se hache en pointillés qui
  scintillent ; un ruban reste continu. Sa portée est une ellipse centrée un peu en avant de la scène : chaque ligne
  pâlit d'autant qu'elle est loin du centre et se fond à ses bouts (`--scene-floor-edge`), avant d'être vue en rasant.
- **Nœuds** : tournés face à la caméra (libellés toujours lisibles de face). **Moyeu** : anneau `--scene-hub` à la
  couleur du domaine (plein pour le domaine regardé), code en `--text-scene-hub` bold Overpass au-dessus à droite,
  cerné d'un halo d'encre (`--scene-halo`) ; le nom complet est dans le nom du bouton. **Technologies** (`explain.tech`, cinq à huit par
  domaine) en éventail vers l'extérieur, à l'opposé de l'API, avec un peu de volume : point `--dot-tag`, libellé en
  `--text-scene` du côté opposé au moyeu, cerné du même halo. Les éventails de l'IA et de l'API sont tournés pour
  qu'aucun lien entre domaines ne barre un libellé (`FANS` de `skills.js`). **Agents** (IA) : sous-moyeu `--scene-sub`, nom
  « Agents » comme un code, plus petit, et ses agents en éventail vers la droite (triage des logs, audit SEO,
  contenus). Les libellés sont avancés de `--scene-lift` vers la caméra, anneaux et points de moitié : toujours
  par-dessus les liens qui passent à côté ou y aboutissent. Pendant la visite, les technologies des autres domaines
  sont plus pâles encore (`--scene-dim-label`).
- **Liens** : rayons de chaque moyeu (`--stroke-scene`, ink-line), droits, et liens entre moyeux (entre domaines,
  IA → agents ; `--stroke-scene-major`, papier effacé), des fils courbes qui ploient un peu vers le sol comme des
  câbles (`wire` de `skills.js` : courbe de Bézier en `SEGMENTS` rubans droits, flèche `SAG` de la longueur). Chaque
  ruban est fait de deux rubans croisés (vu par la tranche, l'un reste visible). Ceux du domaine regardé
  prennent sa couleur (lien entre domaines : la couleur du domaine qui n'est pas l'API). Des requêtes en transit
  (`--dot-transit`, `--duration-travel`, déphasées d'un lien à l'autre) suivent les fils (segment après segment, `@keyframes travel-seg`) du domaine
  regardé (en vue d'ensemble, tous les liens entre domaines), une fois la caméra arrivée, jamais en pause ni hors
  écran.
- **Caméra** : entrée de loin et de biais (`--duration-camera-intro`) jusqu'à une vue d'ensemble de trois quarts,
  plongeante, tournée de l'autre côté que l'entrée, où tout le graphe tient dans le cadre sans qu'aucun code en
  chevauche un autre (test Playwright) ; l'invite arrive avec la caméra ; puis elle va de domaine en domaine
  (`--duration-camera`, `--ease-camera` : départ et arrivée doux, sans rebond), chaque domaine vu de son côté, assez
  près pour remplir la colonne ; le tour fini, elle recule et pivote jusqu'à la vue d'ensemble (même glissé que
  l'entrée), y reste `--duration-rest`, et repart pour un tour. **Vue d'ensemble = vitrine** : les cinq domaines
  allumés, chacun dans sa couleur (anneaux pleins, liens allumés, lien entre domaines à la couleur de celui qui n'est
  pas l'API), sous la requête qui l'a servie, en tête de la scène, à gauche (`GET /competences 200 OK`, `GET /skills`
  en anglais, même voix que l'ouverture des sections : méthode dans la couleur de l'API, chemin en mono papier, statut
  en status-ok ; elle arrive avec la caméra ; pendant la visite et au zoom, son chemin suit le domaine regardé,
  `/competences/data`, méthode à sa couleur), requêtes en transit et respiration : tout le périmètre, du mobile aux LLM, d'un coup d'œil. De si loin,
  les noms des technologies seraient illisibles et se chevaucheraient : ils s'effacent (`--duration-base`), restent
  leurs points et leurs rayons. Les cinq codes y ont la même taille à l'écran quelle que soit leur profondeur (grossis
  de L / (L − zc), L : `--scene-lens` ; × `--scene-overview-code`), sans brume : aucun domaine ne passe devant les
  autres. Le plancher
  de brume y monte (`--scene-fog-min-overview`) : DATA, au fond, reste lisible. Elle est réglée pour la scène la plus
  haute et la plus large ; plus basse (portable 1366 × 768) ou plus étroite à droite du point de fuite (tablette en
  paysage), la caméra recule d'autant (`overviewAt` de `skills.js`) : tout le graphe, codes et technologies, tient
  dans le cadre (test Playwright). Les domaines qu'elle ne regarde pas s'atténuent
  (`--scene-dim`). Au clavier, elle suit le moyeu qui a le focus (`:focus-visible` ; le focus donné par un clic ne
  compte pas). La scène se tourne vers la souris (`--scene-tilt-*`, `--duration-tilt`, souris seulement) et
  respire (`--scene-drift-*`, `--duration-drift`), en pause avec le titre et hors écran.
  Le point de fuite est au milieu de la colonne (`--scene-focus`), porté par un objectif (`.lens`, perspective) ; pour
  un domaine arrêté, l'objectif glisse d'une demi-légende vers la gauche (`translate`, pendant le travelling) : le
  domaine tient au milieu de la place libre. Seules des transformations sont animées, jamais `left` ni
  `perspective-origin`. Chaque domaine, pendant la visite
  et zoomé (avant la légende, `--space-2` avant elle), tient dans le cadre, ses libellés entiers, sans chevauchement et à
  13 px au moins, son moyeu cliquable en son centre, au-dessus du pli quand le hero est en deux colonnes, de 800 à
  1920 px et à 1366 × 768 (réglages par domaine, cible, recul, lacet et au besoin tangage : `FRAME` de
  `skills.js` ; test Playwright).
- **Invite** (dès 48em) : sous la scène, à gauche, en label papier atténué (« Choisissez un domaine pour vous y
  arrêter. ») ; jamais sur le graphe. Elle arrive avec la caméra et s'efface quand un domaine est arrêté (la légende
  prend le relais). Rien ne répète sur la scène le domaine regardé : le titre le dit déjà. Pas de légende permanente :
  la scène garde toute sa largeur pendant la visite.
- **Légende** (dès 48em, domaine arrêté seulement) : le détail du domaine. Dès 47rem de scène, elle est posée sur la
  scène, à droite de la colonne et de la hauteur de la scène (`--scene-legend`, fond d'encre translucide
  `--scene-legend-bg`, filet ink-line à gauche, marges `--space-4`, contenu ancré en haut à `--space-6`) : la scène
  s'arrête à son bord gauche (`clip-path`, `--duration-base`) ; rien ne passe derrière son texte ni ne ressort dans le
  débord. Son titre prend l'anneau de focus quand le clavier l'ouvre, avec `--space-1` d'air de chaque côté. En deçà, sous la
  scène. Elle arrive en fondu. Titre (code dans la couleur du domaine, nom en body bold), phrase d'accroche en body-sm
  papier, puis les trois points, en label papier atténué, marqués d'un tiret dessiné à la couleur du domaine. Ancrée
  en haut : code et nom ne bougent pas d'un domaine à l'autre. Les cinq notes sont empilées dans la même cellule :
  d'un domaine arrêté à l'autre, la sortante s'efface, puis l'entrante arrive, comme le titre.
- **Domaine arrêté** : le moyeu est un bouton (`aria-expanded`). Un clic arrête la visite sur ce domaine et zoome
  (travelling avant, les autres domaines presque effacés : `--scene-dim-zoom`) ; la légende s'ouvre sur son détail
  (ses trois points et « Reprendre la visite » ; le bouton « Pause » du titre s'efface :
  une seule commande) et vient à l'écran si elle dépasse du pli, une fois le
  travelling fait (annulé si le visiteur fait défiler entre-temps). Au clavier, le focus
  passe au titre de la légende. Un second
  clic, « Reprendre la visite » (qui relance aussi un titre en pause) ou Échap relance la visite **tout de suite** :
  la caméra passe au domaine suivant (après PAY, à la vue d'ensemble), et le survol ne l'arrête plus tant que le
  pointeur reste sur le graphe (il y est encore : il vient de cliquer). Titre en pause, le second clic et Échap
  laissent la caméra sur le domaine. Au clavier, le focus rendu au moyeu garde la caméra sur lui et arrête la visite
  (comme tout focus clavier dans le graphe) : elle repart quand le focus en sort. Le focus revient au moyeu (Échap : s'il
  était dans le hero). Le sous-moyeu des agents arrête la visite sur l'IA (souris). Les têtes de bande du plan
  Produits arrêtent la visite sur leur domaine (voir Plan du réseau) : la page remonte au hero, la scène et sa légende
  viennent entières à l'écran, avec « Retour au plan des produits ».
- **Liste** (sous 48em) : voir Plan sur mobile. Un domaine par rangée : station, code, nom, chevron ; technologies en
  body-sm papier atténué, séparées par un « · » dessiné qui finit la technologie qu'il suit ; elles s'alignent sous le
  nom (colonne du code fixe, `--code-em`) ; pour l'IA, une ligne de plus : « Agents » puis la liste. La rangée ouvre
  le détail dessous (panneau encre relevée, filet ink-line, `--radius-md` : accroche en papier, points en papier
  atténué, tiret dessiné) et arrête le titre ; le chevron, un second appui ou Échap le referme, sans bouton « Fermer ».
- **Animations réduites** : pas de défilement du titre (première réalisation, les domaines la changent au clic), pas de
  bouton Pause, ni minuterie, ni requête en transit ; ni entrée, ni vue d'ensemble, ni travelling, ni inclinaison, ni
  respiration. La caméra regarde le domaine du titre ; le focus clavier sur un moyeu la pose d'un coup sur son domaine,
  un clic aussi, zoomé et lisible, et ouvre sa légende : une coupe, pas un mouvement.

### Frise du parcours
Section `#parcours`, « Parcours » dans la navigation, entre Produits et Méthode : ouverture (`04`, `$ git log
--graph`), titre-affirmation, une phrase d'introduction (body, papier atténué), puis la frise, le graphe des postes et les formations.
Aucune animation.
- **Frise** (décision de Mathieu : à l'échelle des années, pas de voies ni de fourches) : sous l'introduction, une
  frise des emplois puis des produits, du plus ancien au plus récent, une rangée chacun (groupe lu « Emplois et
  produits, à l'échelle des années », deux listes nommées, titres en label capitales papier atténué). Chaque rangée :
  un libellé, puis sur l'échelle une barre (`--stroke-line`) de l'année de début à l'année de fin, un arrêt
  (`--station`, fond encre) à chaque bout ; un arrêt ne dépasse jamais le tiers de sa barre (noov.ai, un an, reste une
  barre sur téléphone, même à texte agrandi). Emplois en papier effacé (le rail), produits en papier (la preuve). Libellé
  d'un emploi : nom court (`career.roles[].short`, sinon l'entreprise, sinon l'intitulé) en Overpass semibold body-sm
  et période en mono ; d'un produit : lettre de ligne du plan (N, S, H, C, pastille `--line-letter`), nom (ui) en lien
  texte vers sa fiche (`#produit-<id>`, cible de 44 px de haut, lu « noov.ai (fiche produit) ») et période en mono.
  Nom, période et lettre d'un produit viennent de `products.items` (source unique). Des **repères** (filet
  `--stroke-hair` ink-line) aux changements de poste traversent toutes les rangées : on lit dans quel emploi chaque
  produit a démarré et pris fin (Spreedl chez Intelligence Informatique Service, HugAvenue chez AGC). Leurs années
  dessous, en mono label ; une année du milieu à moins de 4 ans d'une voisine ne s'affiche que sur une frise large
  (conteneur de 56em), à moins de 6 ans pas sur une frise étroite en em (conteneur de moins de 16em : texte agrandi
  sur téléphone). Étroit (conteneur de moins de 40em) : le libellé au-dessus de sa barre, sur l'encre et sur toute la
  largeur (les repères ne se voient qu'entre les barres) ; large : libellés à gauche, échelle à droite (1/3 – 2/3,
  1/4 – 3/4 dès 64em), chaque libellé empilé, le nom puis la période dessous, alignée sur le nom. Une grille CSS,
  une colonne par année : aucune mesure, aucune animation. Barres, repères, années et lettres sont `aria-hidden`.
- **Graphe des postes** : ensuite, un `git log --graph` vertical, du plus récent au plus ancien, dans la gouttière
  gauche du texte : le rail des emplois (3 px, papier effacé) dans l'axe de la station d'ouverture, un commit (cercle
  `--station`, fond encre, trait papier effacé) par poste, centré sur la ligne de sa date ; le dernier poste a son
  commit en papier. Le rail est `aria-hidden`.
- **Poste**, à l'écran : date en mono papier atténué ; le rôle réel en voix machine, comme sur la fiche produit
  (`rôle: lead dev et seul responsable technique`, clé en papier atténué, valeur en papier, repliée sous elle-même) ;
  puis l'intitulé du contrat (Overpass semibold body-sm) et l'entreprise sur une ligne à séparateurs, en papier
  atténué : à l'étroit, l'entreprise passe à la ligne sans « · ». Le rôle, qui ne change pas, domine l'intitulé, qui change : c'est la preuve du
  titre. Texte en body-sm papier. Le titre du poste (`h3`) est le rôle, lu avec l'entreprise (« rôle: lead dev et
  seul responsable technique, Stoney & Praly Sàrl, Suisse ») : en navigation par titres, jamais « Chef de projet ».
  L'intitulé est précédé, pour le lecteur d'écran seulement, de « Intitulé du contrat : » ; l'entreprise, déjà lue
  dans le titre, y est masquée (`aria-hidden`). Le premier poste, sans rôle, garde son intitulé en `h3`. Dans le DOM,
  le rôle vient d'abord ; l'ordre visuel est rétabli en CSS. Sous 30em, le rôle suit sa clé sans retrait.
- **Formation et langues** : hors du graphe, après un filet ink-line ; libellé en label capitales (`h3`), puis une
  liste (une colonne, trois dès 64em ; jamais deux, la troisième serait seule) : intitulé en ui papier, détail en
  body-sm papier atténué.
- **Mise en page** : empilée sous 64em ; à partir de 64em, chaque poste en deux colonnes 5/7 (date, rôle, intitulé et
  entreprise à gauche, texte à droite).

### Circuit d'une feature (Méthode)
Section `#methode`, entre Parcours et Contact, **sans ancre dans la navigation** (les quatre ancres tiennent tout juste à
320 px ; décision de Mathieu) : l'ouverture porte son nom (`05`, « Méthode », `$ claude /feature "section Méthode"`,
la commande qui l'a lancée), puis le titre-affirmation, une phrase d'introduction (body, papier atténué), la ligne et
une phrase de conclusion (même style). Elle répond à une question : *comment je travaille aujourd'hui*, avec ce site
pour exemple. Les agents y sont des outils sous les règles d'une équipe (branche, tests, revue, merge humain), jamais
une équipe qui remplace la mienne. Contenu réel du dépôt (CLAUDE.md, `.claude/agents`, `.githooks/pre-push`), aucun
chiffre (nombre de PR ou de commits : il vieillirait). Aucune animation. On y arrive par le lien du Profil.
- **Dépôt public** : sous la conclusion, comme le code public des Produits : un libellé body-sm papier atténué (ce que
  contient le dépôt), puis, sur sa propre ligne, son chemin `bardey-mathieu/agentic-workflow` en mono (voix machine), en
  lien texte de 44 px de haut, nouvel onglet annoncé (`config.workflowRepo`). Le dépôt
  `agentic-workflow` est généré par `scripts/workflow-repo/build.mjs` : CLAUDE.md et DESIGN.md sans leurs règles éditoriales,
  la commande `/feature`, les deux agents de revue, le hook et la config Playwright. Jamais PRODUCT.md ni le
  code du site (dépôt privé).
- **Ligne** : verticale, sur deux voies d'un module (24 px) dans la gouttière gauche, comme le Parcours. Ma voie est
  dans l'axe de la station d'ouverture ; celle des agents, une voie à droite. Six arrêts : Cadrage (moi : PRODUCT.md, DESIGN.md, CLAUDE.md), Code, Tests,
  Revue, Pull request (agents), Relecture et merge (moi : l'acte humain nomme l'arrêt). La ligne change de voie par un coude à 45° au bas de l'étape qui passe la
  main. Tracé 3 px papier effacé ; arrêt `--station` sur fond encre, trait papier pour mes arrêts, papier effacé pour
  ceux des agents (Live Colour Rule : ce que je tiens est allumé). Aucune couleur de couche. Dessin `aria-hidden`.
- **Étape** : nom en title (`h3`) et, sur la même rangée, un tag (label capitales) qui dit qui la tient : « moi »
  (papier, bordure papier effacé), « agent » ou « agents » (papier atténué, bordure ink-line), lu « Par : moi ». Le
  tag porte en texte ce que dit la voie : la position n'est jamais seule. Puis les commandes et fichiers de l'étape
  en mono papier atténué (liste à séparateurs `.dots-list`), puis le texte en body-sm papier. L'arrêt est centré sur
  la rangée du nom.
- **Mise en page** : empilée sous 64em ; à partir de 64em, chaque étape en deux colonnes 5/7 (nom, tag et commandes à
  gauche, texte à droite), la grille du Parcours. La conclusion s'aligne sur les noms dès 48em, sur le bord en dessous.
  Sous 20em (texte agrandi sur téléphone), la voie passe à `--space-4` et l'écart au texte à `--space-2` ; le tag ne
  se coupe jamais, noms et textes se coupent à la syllabe (`hyphens: auto`).

### Lignes de contact
La ligne e-mail (libellé en label, adresse en lien texte), puis les autres canaux en icônes, dans l'ordre des actions
attendues : CV, LinkedIn, GitHub. L'e-mail a un bouton « Copier » qui passe à « Copié » pendant `--duration-hold`
et l'annonce en `aria-live="polite"`. Aucun moyen de contact
hors de ces lignes.
- **Section** : `#contact`, ouverture 06 et commande `$ mail --to` (variante commande de `SectionOpener.vue`, coloration
  neutre du terminal), titre-affirmation et chapeau ; pas de sur-titre. Même encre que le reste de la page.
- **Ligne e-mail** : une `dl` entre filets ink-line ; libellé (label, papier atténué) au-dessus de l'adresse, puis à
  côté (colonne de `--space-9`) dès 30em, sur la même ligne de base. Empilé, le libellé touche sa valeur : l'air de la
  cible de 44 px du lien fait l'écart. Adresse en lien texte body, 44 px de cible.
- **Canaux en icônes** : sous la ligne e-mail, `--space-5` plus bas, une rangée de boutons-icônes au style CTA
  secondaire (bordure 1 px paper-faint, papier au survol, rayon 4 px, 44 × 44 px au moins), `--space-3` d'écart :
  « CV » (ui, semibold) suivi d'une icône de document, puis les marques LinkedIn et GitHub. Icônes de `--space-5`, en
  aplat papier, `aria-hidden` ; le nom accessible dit le service et le compte (« GitHub, bardey-mathieu »), ou ce
  qu'est le CV (« CV en PDF, 1 page »). Tous s'ouvrent dans un nouvel onglet et le disent au lecteur d'écran ; sans CV
  dans la langue courante, le lien sert le PDF français et le dit (« in French »).
- **Copier** : style CTA secondaire, libellé rogné aux capitales. Les trois libellés (« Copier », « Copié », « Échec »)
  sont superposés, seul l'actif visible : la largeur du bouton ne bouge pas. Absent si le navigateur n'offre pas le
  presse-papiers (le lien `mailto:` reste). En cas d'échec : « Échec » pendant `--duration-hold`, l'adresse est
  sélectionnée pour une copie à la main, et la marche à suivre (« Copie impossible : l'adresse est sélectionnée,
  copiez-la à la main. ») s'affiche sous l'adresse, en body-sm papier atténué, tout en étant annoncée. Les lignes
  suivantes descendent le temps de l'échec puis remontent : accepté, l'échec est rare et la phrase doit se voir. Un nouveau clic est annoncé à nouveau.
- **Mise en page** : empilée (titre, chapeau, lignes) jusqu'à 1023 px ; à partir de 1024 px, titre et chapeau à gauche,
  lignes à droite, calées en haut sur le titre, `--space-7` sous l'ouverture : 6/6 jusqu'à 1279 px (le titre tient en
  deux lignes), puis la grille 5/7 du Profil. Avec le formulaire (voir ci-dessous), il prend la place des lignes : titre,
  chapeau puis canaux à gauche, formulaire à droite, calé en haut sur le titre et décollé de la colonne de gauche
  (`--space-6` de plus que la gouttière jusqu'à 1279 px, puis une colonne vide : 5 | 1 | 6) ; empilé, dans l'ordre du
  DOM et de la tabulation : titre, chapeau, canaux, formulaire (le recruteur a l'adresse et le CV sans défiler le
  formulaire).

### Formulaire de contact
`ContactForm.vue`, dans `#contact`, envoyé pour de vrai à `POST /api/contact` (worker `worker/index.js`). Affiché
seulement si la clé Turnstile est renseignée (`config.turnstileSiteKey`) ; sinon la section garde ses lignes à droite et
sa commande `mail --to`. La ligne e-mail et son bouton Copier restent : c'est le recours de tout échec.
- **Champs** : « Votre nom », « Votre e-mail », « Votre message » (6 lignes, redimensionnable en hauteur) : « Votre »
  les distingue de la ligne « E-mail » voisine, qui est mon adresse. Libellé en label papier atténué (capitales, comme
  ceux des lignes de contact) au-dessus du champ, `--space-2` d'écart, `--space-5` entre deux champs.
  Champ sur ink-raised, bordure 1 px paper-faint (3,8:1), rayon 4 px, padding `--space-3` × `--space-4`, texte body
  papier, 44 px au moins. Survol : bordure paper-muted ; focus : anneau papier ; saisie automatique : même surface et
  même encre (pas le fond du navigateur). Aucun texte indicatif dans les champs. Seule aide : sous le message, sa
  longueur minimale (« 30 caractères au moins. », body-sm papier atténué, reliée par `aria-describedby`), que l'erreur
  remplace. Nom : 2 caractères au moins, dont une lettre ; message : 30 caractères au moins (même règle au worker).
- **Erreurs** : vérifiées à l'envoi, jamais pendant la frappe. Bordure status-error et, sous le champ, le problème et
  ce qu'il faut faire en body-sm status-error (« Indiquez une adresse e-mail valide, par exemple nom@entreprise.fr. »),
  relié par `aria-describedby` ; le premier champ en erreur prend le focus une fois l'erreur rendue, pour qu'elle soit
  lue avec lui. Corriger le champ efface son erreur.
- **Envoi** : bouton « Envoyer le message » au style CTA principal, seul de l'écran (le bouton Contact de l'en-tête
  s'efface tant que le formulaire est à l'écran). Pendant l'envoi, « Envoi… » (libellés superposés : la largeur ne
  bouge pas), fond paper-hover et `aria-disabled`.
- **Résultat** : sous le bouton, dans une région `role="status"` toujours présente, amené à l'écran (sans défilement
  animé avec animations réduites). D'abord la vraie requête en voix machine, `aria-hidden` : `POST /api/contact` puis
  le vrai statut HTTP, code et libellé anglais (`202 Accepted` en status-ok, `502 Bad Gateway`, `403 Forbidden`… en
  status-error) ; sans réponse du serveur (connexion coupée, jeton antispam non obtenu), le mot seul (« Échec »).
  Puis une phrase en body papier. Succès : « **Message envoyé.** Je vous réponds à camille@… » (l'adresse saisie, pour
  qu'une faute de frappe se voie), champs vidés. Échec : la cause (antispam, connexion, serveur) et l'adresse e-mail
  en lien `mailto:` ; les champs restent remplis.
- **Données** : sous le bouton, en body-sm papier atténué, à quoi servent les données, que rien n'est conservé sur le
  site, et le service antispam (Cloudflare Turnstile).
- **Anti-spam** : Turnstile en mode discret (`interaction-only`, thème sombre), chargé quand le formulaire approche de
  l'écran ou au premier focus ; son conteneur ne prend de place que s'il pose une question, et l'attente du jeton se
  suspend pendant ce temps. Un champ piège réduit à un pixel masqué (`sr-only`), hors tabulation, `aria-hidden`, au nom
  qu'aucune saisie automatique ne reconnaît. Le worker vérifie le jeton (action `contact`, nom d'hôte), l'origine, le
  type, la taille et les champs.

### Cas d'étude (noov.ai)
Seconde page du site, `cas-etude-noov.html` (entrée `src/case-study/`, construite par une seconde passe de Vite : voir
CLAUDE.md), ouverte depuis le bouton placé sous les fiches de la section Produits. Elle répond à une question : *comment ce produit était construit et
exploité*. Lecture de trois minutes pour le décideur technique ; mode lecture, pas vitrine.
- **Même monde** : même encre, même en-tête (`TheHeader.vue` avec `home="./"` : le nom et les ancres ramènent à
  l'accueil ; le nom et le bouton Contact sont là dès le premier rendu, sans hero, et la rangée d'ancres sous 1024 px
  ne répète pas Contact) et même pied de page.
- **Ouverture** : un lien texte « Retour à la fiche noov.ai » (`./#produit-noov`, qui allume sa ligne), puis le gabarit
  des sections (`03`, « Cas d'étude », `GET /produits/noov/cas-etude 200 OK`), le titre (`h1`, headline), un chapeau
  (body, papier atténué), le produit en bref en voix machine (`période:`, `rôle:`, `plateformes:`, `statut:`, comme la
  fiche produit) et un sommaire de liens texte vers les six parties.
- **La ligne** : les six parties (contexte, architecture, défi 1, défi 2, ce que je referais autrement, galerie) sont
  les arrêts d'une ligne verticale dans la gouttière gauche, comme le Parcours et la Méthode : tracé `--stroke-line`
  papier effacé, arrêt `--station` centré sur la première ligne du titre de la partie (`h2`, title), relevé d'un
  dixième de corps vers le centre des capitales. Ni sur-titre ni
  numéro de partie : le titre est une affirmation. Dessin `aria-hidden`, aucune animation.
- **Texte** : body à `--measure` ; les points d'un défi en body-sm avec le tiret dessiné des fiches, leur tête en
  semi-gras ; le cas réel (création de comptes en masse, sans date) dans le seul panneau de la page (encre relevée, filet, `--radius-md`,
  titre en ui).
- **Diagramme** (`DiagramEmbed.vue`) : une image statique, le SVG sombre exporté d'Archify (le site n'a qu'un thème),
  sur toute la colonne, dans un cadre filet ink-line, `--radius-md`, proportions réservées, `loading="lazy"`. Il peint
  son propre fond, un cran plus sombre et plus froid que l'encre : écart accepté. Dessous, sa légende (body-sm papier
  atténué ; en anglais, « Diagram in French. » en papier). Ni diagramme interactif, ni plein écran, ni export : rien
  ne se clique.
- **Galerie** : trois groupes (Site et blog, Web app, Back-office), titre en ui ; captures WebP avec `width`/`height`,
  `loading="lazy"`, texte alternatif FR et EN, filet ink-line et `--radius-sm`, sans ombre ni fausse fenêtre ; légende
  en body-sm papier atténué. Chaque capture est une vignette liée à sa plus grande variante. Site : deux colonnes dès
  48em, jusqu'à `--media-max`. Web app : trois écrans de téléphone côte à côte à toutes les largeurs, jusqu'à
  `--shot-phone-max` chacun. Back-office : le contenu central seul (ni barre latérale ni en-tête), une capture par rangée, deux côte à côte dès
  48em, en `srcset` 800 / 1156.
  La galerie reste une annexe : elle ne prend pas plus de place que le récit.
- **Fin** : « Me contacter » (CTA principal, `./#contact`) et « Retour au plan des produits » (CTA secondaire), l'un
  sous l'autre en pleine largeur sous 30em.
- **Poids** : moins de 1 Mo transférés, page entière parcourue (test Playwright).

### Pied de page
`TheFooter.vue`, après `main`, sur l'encre de la page : un filet ink-line à la largeur du contenu, puis une ligne en
body-sm papier atténué, « © année Mathieu Bardey · Bordeaux, France », en ligne à séparateurs (voir Séparateur « · ») :
aucun « · » n'ouvre ni ne finit une ligne. Aucune mention de démonstrations : le site n'en a
pas (voir Requête API).

### Sans JavaScript
Le site est une application Vue : sans JavaScript, `index.html` affiche un court message en body papier sur l'encre
(`.noscript`), en français puis en anglais, avec les liens du CV et de LinkedIn. Rien d'autre.

### Image de partage
`public/img/og-image.jpg` (1200 × 630), aperçu du lien sur LinkedIn et dans les messageries. Rendue depuis
`scripts/og-image/og-image.html` avec les tokens et polices du site, racine à 24 px (système rem agrandi de 1,5),
par `node scripts/og-image/render.mjs`.
- **Plancher de l'image** : LinkedIn l'affiche vers 550 px de large (0,46). Aucun texte sous 28 px dans l'image, soit
  13 px à l'écran ; le script refuse de rendre en dessous, ou si un texte déborde.
- **À gauche**, le premier écran du hero resserré : nom sur une ligne (72 px), rôle sur deux lignes (42 px, plus grand
  qu'au site : c'est l'information utile de l'aperçu), puis stack en mono, « Depuis 2005 · Bordeaux ou full remote »
  et badge « Disponible · CDI », tous trois à 30 px. Le filet du badge y est en papier effacé (l'ink-line disparaît
  une fois l'image réduite).
- **À droite**, le plan du site sur mobile, agrandi : lettres N, S, H, C, têtes de bande au code précédé d'un anneau
  de la couleur de la couche, stations et correspondances dans la couleur de leur couche, lignes au repos (exception
  à la Live Colour Rule).
- **Figée** : pas d'année calculée (« 21 ans »). À régénérer quand la disponibilité change, puis incrémenter `?v=`
  dans `og:image` (`index.html`) pour que les réseaux rechargent l'image.
- **Français seulement**, comme les balises de partage : l'URL est la même dans les deux langues.

### Mouvement
- **Durées** : instant 100 ms (couleur), quick 180 ms (état), base 280 ms (panneau), slow 600 ms (recentrage du plan, tracé de la ligne choisie),
  travel 2,4 s (segment parcouru), blink 1 s (curseur), hold 8 s (état « Copié »), cycle 4,2 s (titre cinétique), rest 5 s (vue d'ensemble du graphe entre deux tours), camera
  1,8 s et camera-intro 2,4 s (caméra du graphe du hero), tilt 900 ms (inclinaison vers la souris), drift 22 s
  (respiration de la scène).
- **Courbes** : `--ease-out` `cubic-bezier(0.2, 0, 0, 1)` pour les entrées, déplacements et changements d'état ;
  linéaire pour ce qui circule ; `--ease-camera` `cubic-bezier(0.65, 0, 0.35, 1)` pour la caméra du hero (départ et
  arrivée doux, comme un travelling). Aucune courbe à rebond.
- **Propriétés animées** : `transform`, `opacity` et couleurs uniquement ; jamais `left`, `top`, `width`, `height` ni
  `stroke-width`. Un `transform` n'emploie jamais `instant` ni `quick`, pour qu'il disparaisse avec les animations
  réduites.
- **Tokens côté JavaScript** : les animations sont en CSS, sans bibliothèque d'animation. Pour les minuteries (titre
  cinétique, état « Copié »), `useMotionTokens.js` lit les durées et courbes dans les variables CSS (`getComputedStyle`)
  et suit `useReducedMotion` ; aucune durée n'est écrite en dur dans un composant. La scène en volume du graphe
  du hero est en CSS : sa caméra est faite de propriétés enregistrées (`@property`) que les transitions animent ; le
  JavaScript ne fait que choisir le point de vue.
- **Au repos** : rien ne tourne en boucle hors champ ; les animations s'arrêtent quand leur section quitte l'écran.

### Animations réduites (`prefers-reduced-motion: reduce`)
- Les durées base, slow et travel valent 0,01 ms (`tokens.css`), pour que `transitionend` se déclenche encore.
- Les requêtes en transit, le curseur et toute boucle ne sont pas instanciés (`v-if`), pas seulement masqués. Le
  titre cinétique du hero ne défile pas ; son graphe est statique, sans tracé d'entrée.
- Seuls restent les fondus de couleur et d'opacité de 100 à 180 ms.

### Migration
Refonte terminée : les anciennes variables de `main.css` (palette claire, bleu cobalt) et ses classes héritées
(`.btn`, `.h2`, `.eyebrow`, `.muted`, `.wrap`, `.lead` globales) sont supprimées. `main.css` ne garde que les polices,
la base (corps en `--text-body`, liens en papier, anneau de focus `--focus-ring` et sélection papier par défaut), la
ligne à séparateurs, le lien d'évitement et `.sr-only`, tous sur les tokens de `tokens.css`. La page est sur le fond encre : `html` et `body` en `--color-ink` (aucune jonction de
section ne laisse voir un autre fond), `color-scheme: dark` et la couleur de thème `#14171D`.

## Do's and Don'ts

### Do:
- **Do** garder l'encre de nuit (#14171D) comme fond unique de toute la page.
- **Do** n'allumer une couleur de couche que sur une station, une ligne ou une requête active, avec son code texte.
- **Do** ouvrir chaque section par son numéro de station, son nom et sa ligne de requête mono, en `aria-hidden` (sauf le
  Profil, dont l'invite du terminal porte déjà `whoami`).
- **Do** donner aux quatre produits la même fiche, la même taille, du plus récent au plus ancien.
- **Do** caler le plan sur le module de 24 px : lignes verticales, bandes horizontales, coudes à 45°.
- **Do** passer par les tokens de `src/styles/tokens.css` pour toute couleur, taille, durée, courbe et graisse.

### Don't:
- **Don't** alterner les fonds de section (noir, gris, blanc, bleu), ni poser un aplat de couleur sur une section.
- **Don't** utiliser de bleu roi ni de bleu saturé, ni de dégradé, de verre dépoli, de flou d'arrière-plan ou de lueur.
- **Don't** utiliser de courbe à rebond ni animer `left`, `top`, `width`, `height` ou `stroke-width`.
- **Don't** afficher de texte sous 13 px ni de taille de texte en `px`.
- **Don't** donner une couleur propre à un produit.
- **Don't** montrer de capture d'écran de produit hors du cas d'étude noov.ai, de lien vers un produit en ligne ni de
  chiffre absent de PRODUCT.md.
- **Don't** dessiner de fausses fenêtres (pastilles rouge, jaune, vert), d'emoji ou d'icône décorative. Exceptions :
  la barre de titre du terminal du Profil, façon Windows Terminal (onglet, réduire, agrandir, fermer), d'un trait
  papier atténué, non cliquable ; les icônes des canaux de Contact (document du CV, marques LinkedIn et GitHub), qui
  sont les liens eux-mêmes.
- **Don't** afficher de durée de requête, ni faire croire qu'une requête de signalétique touche un serveur réel (seule
  `POST /api/contact`, celle du formulaire, part vraiment).
- **Don't** laisser une couleur porter seule une information.
