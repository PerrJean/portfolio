# 0132 — Un budget de poids servi par page, tenu par un test

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `en cours` | 500 | | `claude-opus-5-5` |

**Origine** : registre/0127, « Reste » : aucun budget de poids servi au
projet, des pages à captures de 112 à 609 ko gzip (mesure de la carte, qui
compte toute image citée). Jean a retenu ce chantier le 2026-12-28 (transmis
par la session maître) : le poids des pages est ce que le recruteur ressent.

**À faire** :
- mesurer le poids servi de chaque page construite, FR et EN, en gzip
  (HTML, CSS, JS, polices, images), ranger les pages et dire ce qui pèse ;
- spécifier par questionnaire avec Jean le plafond, ce qui compte, le seuil
  d'alerte et le sort des pages qui dépassent, puis la spec et son go ;
- un test, joué par `npm run verifier`, qui attend une condition et jamais
  une durée ; alléger ce que Jean décide, sans toucher au contenu ni au
  texte, captures sur données synthétiques (C5) ;
- `blocs.json` à jour si la convention le permet ; la carte doit passer.

**Coût estimé** : 500 (convention, registre/0111), somme des rôles :
- session : 300 (mesure statique et dans Chromium, questionnaire, test,
  allègement des captures, fusion et CI ; 0130 : 237, 0127 : 227 avec une
  mesure de `dist/`) ;
- revue : 200, deux tours prévus de 100 (chantier de code ; 0131 : 129
  pour un tour) ;
- spec, tests, code, corrections, essai, autre : 0 (la session écrit test
  et code, comme 0129 à 0131 ; un agent neuf relit et casse).

Méthode : session seule (la session écrit test et code ; s'y ajoute la
relecture par un sous-agent neuf)

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03), 0131
(×0,46) : ×0,95, sous ×1,5 : aucune ligne relevée.

**Branche** : `claude/chantier-0132-poids-020f50`, partie de `efd8793`
(`origin/main`), worktree `.claude/worktrees/chantier-0110-registre-4f4bc8`.
Dépôt public, aucune CI de branche (`M71-1` écartée) : le poste juge par
`npm run verifier`, puis `deploy.yml` sur `main`. Le chantier 0133 tourne à
côté (`.github/workflows/`, `package.json`, `tests/outils.mjs` déplacé,
quelques tests) : rien de cela n'est touché ici.

## Carte des blocs

`python "C:\Users\Jean PERRIER\.claude\skills\architecte\outils\carte.py"
--racine .` sur `efd8793` : code 0, « Hors carte : aucun fichier ».

| bloc touché | mesure | plafond | marge (moitié) | ajout estimé |
|---|---|---|---|---|
| tests | 5 320 lignes, 73 % | 7 200 (alerte 5 760) | 1 880 (940) | +150 (un test navigateur) |
| medias | 40 lignes, 3 032 346 octets | sans budget | — | −400 000 octets environ si les captures s'allègent |
| contenu | 1 443 lignes, 65 % | 2 200 | 757 (378) | ±0 (chemins d'images seuls) |
| configuration | 725 lignes | sans budget, 800 par fichier | — | +1 (`blocs.json`) |

Aucun ajout n'atteint l'alerte (tests : 5 470, 76 %) ni la moitié d'une
marge. architecte : non requis.

Doublon relevé par la carte : `tests/infobulles-navigateur.test.mjs:26` et
`tests/menu-navigateur.test.mjs:13`, 8 fenêtres : le petit serveur local
`servir()` et sa table de types. Un test navigateur de poids en ferait la
troisième copie (question au questionnaire).

## Mesure

Site construit par `npx astro build --outDir .dist-poids` (12 s) sur
`efd8793`. Deux mesures, scripts hors du dépôt (dossier temporaire de la
session) ; taille : gzip niveau 9 pour le texte (HTML, CSS, JS, SVG), brute
pour les binaires (PNG, JPG, WOFF 2), comme les sert GitHub Pages.

**Statique** (`mesure-poids.mjs`, lecture du HTML) : majorant. Il compte les
29 fichiers de police que cite la CSS (83,6 ko) et toute `<img>`, y compris
la grille complète de la matrice (374 ko), rangée dans un `<details>` fermé.

**Dans Chromium** (`mesure-navigateur.mjs`, playwright, petit serveur
local) : ce que le navigateur demande vraiment. « Ouverture » : jusqu'au
réseau calme, sans défiler ; « entière » : après défilement jusqu'en bas.
22 pages en 23,3 s à une largeur.

| page (FR ; EN à ±2 ko) | ouverture 1280 px | ouverture 375 px | entière | dont images |
|---|---|---|---|---|
| UserVoice | 198,9 | 198,9 | 371,8 | 319,2 (2 PNG) |
| tableau de bord client | 185,7 | 176,9 | 308,8 | 254,2 (3 JPG, 3 SVG) |
| matrice | 194,3 | 194,3 | 194,3 | 140,8 (1 PNG) |
| audit contenu | 114,8 | 55,4 | 152,1 | 96,7 (2 PNG) |
| démo DentalSoft | 95,2 | 95,2 | 95,2 | 0 (HTML 57,7) |
| fusion | 88,7 | 74,4 | 88,7 | 34,3 (SVG) |
| analyse NPS, mises en situation, accueil | 54,4 à 55,1 | id. | id. | 0 |
| mon métier, à propos, 404 | 43,8 à 44,6 | id. | id. | 0 |

En ko (1 000 octets). Ce qui pèse :
- **les captures** : de 0 à 319 ko par page, 86 % de la page UserVoice ;
  toutes en `loading="lazy"`, mais celles qui tombent à moins d'un écran et
  demi du haut se chargent quand même à l'ouverture (UserVoice, matrice) ;
- **les polices** : 37,5 ko à chaque page (trois graisses, sous-ensemble
  latin seul : Chromium ne charge que les plages de caractères utilisées) ;
- HTML 3 à 11 ko et CSS 3 à 7 ko ; aucun JS externe.

**Temps** (`node -e`, transfert plus quatre allers-retours) :

| | 4G lente (1,6 Mb/s, 150 ms) | 4G (10 Mb/s, 50 ms) |
|---|---|---|
| page texte, 54,8 ko | 0,9 s | 0,2 s |
| UserVoice, ouverture, 198,9 ko | 1,6 s | 0,4 s |
| UserVoice, entière, 371,8 ko | 2,5 s | 0,5 s |

Le texte s'affiche dès le HTML, la CSS et les polices (55 ko, 0,9 s en 4G
lente) : les images ne le retardent pas.

**Formats essayés** (`essai-formats.py`, Pillow 12.3, rien d'écrit dans
`public/`), en ko :

| capture | actuel | WebP sans perte | WebP q85 |
|---|---|---|---|
| uservoice/analyse.png | 146,3 | 57,9 | 96,6 |
| uservoice/tableau-nps.png | 172,9 | 61,5 | 90,7 |
| matrice/grille-extrait.png | 140,8 | 87,6 | 309,9 |
| matrice/grille-complete.png | 373,9 | 262,7 | 1 131,6 |
| audit-contenu (3 PNG) | 132,8 | 95,0 | 256,1 |
| atelier-pilotage (3 JPG) | 231,1 | — | 165,8 |
| total | 1 197,8 | 564,7 (PNG) + 231,1 (JPG) | 2 050,7 |

Le WebP sans perte divise les PNG par 1,7 en moyenne (UserVoice par 2,7),
sans perte d'image ; le WebP avec perte grossit les captures d'écran, sauf
les deux de UserVoice ; il allège les photos JPG (−28 % à q85).
