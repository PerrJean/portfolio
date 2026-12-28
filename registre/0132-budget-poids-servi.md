# 0132 — Un budget de poids servi par page, tenu par un test

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 500 | 684 | `claude-opus-5-5` |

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

## Tranché

- **2026-12-28, Jean**, questionnaire (« question par question ») :
  1. **Ce qui compte** : « Page entière ». Tout ce que la page charge quand
     on la fait défiler jusqu'en bas, dans Chromium, images différées
     comprises ; une image d'un `<details>` fermé n'est pas comptée.
  2. **Alerte** : « Message à 80 %, rouge au plafond ».
  3. Question du plafond reposée : Jean a demandé « on en gère que les pages
     de portfolio ici non ? ». **Périmètre** : « Portfolio seul ». Les 21
     pages du gabarit (FR, EN, 404), sans la démo DentalSoft ; `blocs.json`
     ne change pas.
  4. **Plafond** : « 350 ko, un seul ».
  5. **Images** : « WebP, PNG et photos ». PNG en WebP sans perte, JPG en
     WebP q85.
  6. **Serveur** : « Une copie partagée ». Un module de test commun, importé
     par les deux tests navigateur existants, dans un commit à part avant le
     test.
- **2026-12-28, Jean** : spec ci-dessous validée (« Go »).

## Spec

1. **Mise en commun, commit à part, avant le test.** `tests/serveur.mjs`
   exporte `servir(racine)`, le petit serveur `node:http` des tests
   navigateur, et sa table de types (celle d'`infobulles-navigateur`, la plus
   large). `menu-navigateur` et `infobulles-navigateur` l'importent et
   appellent `servir(DIST)` ; aucune assertion ne change. Le module ne lit
   pas `tests/outils.mjs` (déplacé par 0133) : la racine lui est passée.
   Cas repris de la règle existante, chacun gardé : URL indécodable → 400 ;
   chemin hors de la racine → 403 ; dossier → son `index.html` ; fichier
   absent → 404. Écart accepté : le test du menu sert désormais `.jpg`,
   `.ico`… avec leur vrai type au lieu d'`application/octet-stream` ; aucune
   de ses assertions n'en dépend. Les corps des deux copies ne sont pas
   identiques (mise en forme, table de types) : le remplacement se fait sur
   décision de Jean (tranché 6), pas par la règle du remplacement petit.
2. **Images.** Les 7 captures PNG passent en WebP sans perte, les 3 JPG en
   WebP qualité 85 (Pillow 12.3, `method=6`), mêmes dimensions ; les anciens
   fichiers sont retirés de `public/captures/`. Dans les 8 fichiers de
   contenu concernés (UserVoice, matrice, audit contenu, tableau de bord,
   FR et EN), seule l'extension des `src` et `href` change : ni texte, ni
   description d'image, ni dimension. Les briefs de `prompts/` et les
   brouillons de `redaction/`, historiques, ne changent pas.
3. **Test** `tests/poids-navigateur.test.mjs` (suffixe `-navigateur` : joué
   par `npm run verifier` complet et la CI, pas par `--rapide`). Pour chaque
   page de `pagesHtml()` (les 21 du gabarit, sans `usecase/`), à 375 × 812 et
   à 1280 × 800 : ouvrir la page, noter chaque requête vers le serveur local,
   la faire défiler jusqu'en bas image par image, puis attendre une
   condition, jamais une durée : chaque `<img>` rendue hors d'un `<details>`
   fermé est `complete`, `document.fonts.ready` est résolu, plus aucune
   requête n'est en cours. Poids : la somme des fichiers distincts demandés,
   gzip niveau 9 pour le texte (`html`, `css`, `js`, `mjs`, `svg`, `json`,
   `xml`, `txt`), taille brute sinon.
   - Rouge si une page dépasse **350 000 octets** à une largeur : le message
     nomme la page, la largeur, le poids, le plafond et ses trois fichiers
     les plus lourds.
   - Au-delà de **280 000 octets** (80 %), vert, mais un message de
     diagnostic nomme la page, la largeur, le poids et le pourcentage.
   - Garde : une requête vers le site qui ne mène à aucun fichier rend le
     test rouge (une image cassée ne doit pas alléger la page).
4. **`CONTRAT.md`**, « Les règles du site » : une ligne, « **Léger** : une
   page du portfolio pèse au plus 350 ko, images comprises (registre/0132). »
5. **`blocs.json`** : inchangé (tranché 3). Journal : une section de vague
   pour 0132.

**Blocs** : `tests` 5 320 lignes, ajout prévu +130 (test +170, mise en
commun −40), plafond 7 200, alerte 5 760 : 5 450 attendues (76 %).
`contenu` : ±0 ligne. `medias` : −400 000 octets environ, sans budget.

**Contrôle de masse** : sans objet (ni calcul pur au-delà d'une somme, ni
analyse de texte, ni règle de dates).

**Critères d'acceptation** :
- `npm run verifier` vert ; le nouveau test tourne en complet et pas en
  `--rapide` ;
- toutes les pages sous 280 000 octets après l'allègement (UserVoice
  attendue vers 172 ko, tableau de bord vers 244 ko), donc aucun message ;
- le test rougit sur une page lourde : cassures jouées avant la revue
  (plafond abaissé, une capture PNG remise, une image cassée) ;
- PNG et WebP identiques au pixel (comparaison Pillow, commande collée) ;
  JPG et WebP de mêmes dimensions ;
- `git diff` des 8 fichiers de contenu : seules des extensions changent ;
- la visionneuse ouvre une capture WebP (vu dans le navigateur) ;
- carte des blocs en code 0, aucun fichier hors carte.

## État de référence

`npm run verifier` sur `81ad149` (fiche seule, arbre de `efd8793`), dans
ce worktree, après `npm ci` (code 0) : `ℹ tests 380`, `ℹ pass 380`,
`ℹ fail 0`, `verifier : VERT -- build 7 s, tests 101 s, check 31 s, total
140 s`.

## Réalisation

**Mise en commun** (`dc45950`, commit à part) : `tests/serveur.mjs`,
60 lignes, exporte `servir(racine)`, `fichierDemande(racine, adresse)`
(réutilisé par le test de poids pour retrouver le fichier d'une requête) et
`TYPES`. Les deux tests navigateur : 4 lignes ajoutées, 84 retirées (`git
diff --stat`), seules des lignes d'import, la copie retirée et l'appel
`servir(DIST)` ; aucune assertion. Joués sur le site de référence
(`.dist-poids`) : `ℹ tests 9`, `ℹ pass 9`.

**Images** (`convertir.py`, Pillow 12.3, hors du dépôt) : 10 captures,
`fautes : 0`. Les 7 PNG en WebP sans perte, chacun « identique au pixel »
(relu et comparé par `ImageChops.difference`) ; les 3 JPG en WebP q85,
« mêmes dimensions ». Ni profil de couleur ni EXIF dans les originaux.
Octets : 1 197 794 → 730 502. Contenu : 34 remplacements dans 8 fichiers ;
`diff-extensions.mjs` : « lignes retirées 18, ajoutées 18, lignes qui
changent autre chose que l'extension : 0 ».

**Test** `tests/poids-navigateur.test.mjs`, 166 lignes, 5 cas : trois
règles du compte (bornes du plafond et de l'alerte, ressource sans fichier,
texte compressé et binaire brut), puis les 21 pages à 375 × 812 et à
1280 × 800, quatre pages à la fois. Garde ajoutée aux cassures : chaque
page mesurée une fois.

Sur le site d'avant (`DIST=.dist-poids`, 10 s) : `ℹ fail 2`, UserVoice FR
371 848 et EN 371 667 octets (106 %), plus lourds `tableau-nps.png`
172 920 et `analyse.png` 146 315 ; alerte à 88 % pour le tableau de bord
FR et EN. Sur le site allégé (`npx astro build --outDir .dist-apres`) :
`ℹ tests 5`, `ℹ pass 5`, aucune alerte. Mesure dans Chromium après
allègement, page entière : tableau de bord 243,5 ko (70 %), UserVoice
172,0, matrice 141,1, audit contenu 124,9 ; ouverture la plus lourde :
tableau de bord, 167,7 ko.

**Visionneuse** (`visionneuse.mjs`, Chromium) : le clic sur une capture
ouvre le dialogue, image chargée : `analyse.webp` 1360 × 1406 (UserVoice),
`photo-atelier.webp` 1600 × 1200 (tableau de bord).

**Carte** (`carte.py --racine .`, fichiers indexés) : code 0, « Hors
carte : aucun fichier » ; `tests` 5 466 / 7 200 (75 %, ajout réel +146
pour +130 prévus) ; `contenu` 1 443 (±0) ; `medias` 3 032 346 → 2 565 054
octets.

**Hors spec** : l'attente « plus aucune requête en cours » est retirée du
test. Chaque requête est notée dès qu'elle part et son poids se lit sur le
disque : l'attente n'ajoute rien (cassure non vue, ci-dessous, première
passe). Les deux autres conditions restent.

## Cassures avant la revue

Jouées par la session (`node cassures.mjs .`, hors du dépôt) : une
édition à la fois, `node --test tests/poids-navigateur.test.mjs`, fichier
rétabli ; à la fin `git diff --exit-code tests/serveur.mjs` : 0 et le
hachage du test inchangé.

| famille | cassure | site | test qui rougit |
|---|---|---|---|
| 1, bornes | `poids > PLAFOND` → `>=` | après | plafond et alerte : bornes comprises |
| 1, bornes | `poids > PLAFOND * ALERTE` → `>=` | après | plafond et alerte : bornes comprises |
| 2, absent | `for (const m of manquants)` → `of []` | après | une ressource demandée sans fichier est une faute |
| 2, mauvais type | `TEXTE` → `/^$/` (texte compté brut) | après | le texte compte compressé ; les deux largeurs |
| 3, cas combinés | une seule page mesurée (`slice(0, 1)`) | avant | les deux largeurs (non vue en première passe : garde ajoutée) |
| 3, cas combinés | une page comptée deux fois | après | les deux largeurs |
| 4, garde | filtre du `<details>` fermé retiré | après | les deux largeurs (attente sans fin, délai de playwright) |
| 4, page entière | défilement retiré | avant | les deux largeurs |
| 4, module commun | dossier → `index.html` retiré (`tests/serveur.mjs`) | après | les deux largeurs |
| 4, hors spec | attente des requêtes en cours retirée | après | non vue (première passe) : attente retirée du code |
| 5, geste réel | `analyse.webp` effacée d'une copie du site | copie | les deux largeurs : « demandé, aucun fichier ne lui répond » |
| 5, geste réel | site d'avant, captures PNG | avant | UserVoice à 106 % (plus haut) |

Contrôle de masse : sans objet (spec).

## Revue

Avant le tour 1 : commit `91cf744` (code), brief `4ab2e3b`
(`prompts/0132-revue.md`) ; `npm run verifier` sur `91cf744` : `ℹ tests
385`, `ℹ pass 385`, `ℹ fail 0`, `verifier : VERT -- build 29 s, tests
101 s, check 18 s, total 148 s` (test de poids : 48 s sous la charge).

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, 134 739 tokens au
harnais), complet, sur `91cf744` : **PASSE SOUS RÉSERVE, code juste**.
Mise en commun sans assertion changée, quatre cas du serveur gardés ;
compte de page entière juste (sonde : UserVoice 171 953, matrice 141 122
sans la grille repliée, tableau de bord 243 499 avec les SVG larges) ;
totaux identiques avec 4 pages en parallèle ou 1 ; PNG identiques au pixel
(`ImageChops.difference`, `bbox=None` × 7, `VP8L`), JPG de mêmes
dimensions (écart moyen 1,17 par canal) ; chiffres de la fiche rejoués.
Deux réserves :
- R1 : une image rendue jamais chargée bloque l'attente jusqu'au délai de
  playwright (30 s), et le message ne nomme ni la page ni l'image (sa
  cassure K5 : image différée hors de l'écran dans une copie d'`a-propos`) ;
- R2 : rien ne tient la collecte des requêtes ; sa cassure K1 (`&&
  r.resourceType() !== 'image'` dans le filtre des requêtes) reste verte,
  même sur le site d'avant.

Remarques non bloquantes : commentaire « un écran par image » inexact (pas
d'un demi-écran) ; aucune garde sur la liste des largeurs.

R1 change le code du test : le tour compte comme un NE PASSE PAS (skill
`chantier`, « Après PASSE SOUS RÉSERVE »), un tour ciblé est dû.

**Corrections** (garde en défaut : la collecte et l'attente des images) :
- R2 : `chargerEntiere` rend l'adresse de chaque image rendue hors d'un
  `<details>` fermé ; une image rendue absente des requêtes notées est une
  faute (« image … rendue, absente des requêtes comptées »), avec son cas
  sur `juger` ;
- R1 : l'échec de l'attente est repris et relancé avec la page, la largeur
  et les adresses des images non chargées ;
- remarques : commentaire corrigé (« d'un demi-écran par rendu ») ; cas
  « deux largeurs : téléphone et bureau » (375 et 1280).

Rejeu (`cassures-revue.mjs`) : K1 sur le site d'avant, code 1, « image
/captures/atelier-pilotage/photo-atelier.jpg rendue, absente des requêtes
comptées » ; sur le site allégé, code 1, même faute pour
`carnet-relecture.webp` ; K5 sur une copie, code 1 en 62 s,
« a-propos/index.html (375 × 812) : images rendues jamais chargées :
http://127.0.0.1:60489/captures/uservoice/analyse.webp (page.waitForFunction:
Timeout 30000ms exceeded.) », de même à 1280 ; test rétabli. Test intact :
`ℹ tests 7`, `ℹ pass 7` sur le site allégé ; `ℹ pass 5`, `ℹ fail 2` sur le
site d'avant (UserVoice). Tableau des cassures rejoué en entier : toutes
vues, hachage du test inchangé. Test : 186 lignes.

Avant le tour 2 : commit `0473ba5`, brief `357adaa`
(`prompts/0132-revue-2.md`) ; `npm run verifier` sur `0473ba5` : `ℹ tests
387`, `ℹ pass 387`, `ℹ fail 0`, `verifier : VERT -- build 10 s, tests
108 s, check 17 s, total 135 s`.

**Tour 2** (agent neuf, rôle revue, ciblé : diff `4ab2e3b..0473ba5`,
120 707 tokens au harnais) : **PASSE SOUS RÉSERVE, code juste**. K1 rougit
sur les deux sites et nomme chaque image, `<picture>` compris ; K5 nomme
page, largeur et image ; sur une copie à cas de bord (`?v=1`, `data:`,
`srcset`, `<picture>` à repli absent, image en double), aucune fausse faute
sauf une ; `currentSrc` nécessaire (sa cassure M1, `i.src` seul : 12
fausses fautes) ; test intact vert sur le site allégé, rouge sur l'ancien.
Réserve R3 : la garde rougit à tort sur une image dont l'adresse porte un
`#` (`currentSrc` garde le fragment, la requête non) ; aucune page réelle
n'a ce cas. Remarques non bloquantes : rien ne tient la garde elle-même
(K1 et source vidée : vert) ; adresse complète avec le port dans le message
de R1 ; texte du message de R1 non tenu ; une image en double signalée deux
fois ; une erreur d'une autre nature dans l'attente porterait le même
message ; la garde ne voit que les `<img>`.

R3 change le code : le tour compte comme un NE PASSE PAS (le deuxième) ;
un tour ciblé est dû.

**Corrections** (garde en défaut : la comparaison des adresses) : la garde
passe dans une fonction pure, `oublieesDe(images, demandes, base)`, qui
retire le fragment avant la comparaison et écarte les adresses hors du site ;
son cas (`#x`, `?v=1`, `data:`, image non demandée) tient aussi la garde
elle-même (première remarque). Le message de R1 donne le chemin du site
sans l'origine. Cassure « fragment gardé » (`.map((a) => a.split('#')[0])`
→ `.map((a) => a)`) : « ✖ garde de la collecte : fragment retiré, hors
site écarté, image non demandée signalée », `ℹ fail 1` ; rétabli. Test
intact : `ℹ tests 8`, `ℹ pass 8` sur le site allégé ; `ℹ pass 6`, `ℹ fail
2` sur le site d'avant. K1 rejouée : code 1 sur les deux sites ; K5 : code
1, « a-propos/index.html (375 × 812) : images rendues jamais chargées :
/captures/uservoice/analyse.webp (page.waitForFunction: Timeout 30000ms
exceeded.) ». Test : 200 lignes.

Avant le tour 3 : commit `8cfc0ea`, brief `4262c00`
(`prompts/0132-revue-3.md`) ; `npm run verifier` sur `8cfc0ea` : `ℹ tests
388`, `ℹ pass 388`, `ℹ fail 0`, `verifier : VERT -- build 10 s, tests
105 s, check 24 s, total 140 s`.

**Tour 3** (agent neuf, rôle revue, ciblé : diff `357adaa..8cfc0ea`,
95 328 tokens au harnais) : **PASSE**. Aucune adresse d'image du site à
fragment, `%`, `?` ou hors ASCII (34 adresses distinctes) ; une copie
d'`a-propos` avec `analyse.webp#x` et `tableau-nps.webp?v=1#y` : vert,
8 sur 8 ; K1 sur cette copie : rouge, les deux images signalées ; trois
cassures de `oublieesDe` (garde muette, hors site gardé, coupure sur `?`),
toutes rouges ; message d'une image jamais chargée : chemin du site, page,
largeur ; test intact vert sur le site allégé, rouge sur l'ancien
(UserVoice seule). Remarques non bloquantes : le message garde le fragment
de l'adresse écrite ; `startsWith(base)` compare des chaînes, une adresse
sur un autre port préfixé passerait pour le site (impossible sur les pages
réelles, adresses relatives ; les tiers relèvent de `tiers.test.mjs`).

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | NE PASSE PAS | complet, sur `91cf744` ; rendu PASSE SOUS RÉSERVE, compté NE PASSE PAS (R1 change le code) | 1 (R1, message muet d'une attente bloquée) | 2 (R2 collecte, largeurs) | 0 |
| 2 | NE PASSE PAS | ciblé, sur `0473ba5` ; rendu PASSE SOUS RÉSERVE, compté NE PASSE PAS (R3 change le code) | 1 (R3, fragment d'adresse) | 1 (la garde elle-même) | 1 (R3 né de la correction de R2) |
| 3 | PASSE | ciblé, sur `8cfc0ea` | 0 | 0 | 0 |

## Intégration de `main`

`main` a avancé pendant la revue (fusion de 0133, `7f342b3`). `git
merge-tree --write-tree HEAD origin/main` : code 0, sans conflit. `git
merge --no-ff --no-commit origin/main`, `npm ci` (code 0, le verrou a
changé), `npm run verifier` sur le résultat : `verifier : 31 fichiers de
tests`, `ℹ tests 404`, `ℹ pass 404`, `ℹ fail 0`, `verifier : VERT --
build 15 s, tests 121 s, check 22 s, total 158 s` ; commit `da7579e`.
`tests/outils.mjs` réexporte ce que le test importe (`DIST`, `exigerDist`,
`pagesHtml`, `fichiersDuSite`, `liste`) depuis `ops/commun/site.mjs` ;
`tests/serveur.mjs` ne lit pas `tests/outils.mjs`.

## Clôture

**Coût réel : 684** (milliers de tokens, convention de registre/0111) :

| rôle | estimé | réel |
|---|---|---|
| session | 300 | 333 (`get_usage` : 333 014 au relevé de clôture) |
| revue | 200, deux tours | 351, trois tours : 135 (134 739), 121 (120 707), 95 (95 328) |
| autres | 0 | 0 |
| total | 500 | 684, écart ×1,37 |

**Cause de l'écart** : la revue a pris trois tours au lieu de deux (+151).
Les tours 1 et 2 ont rendu PASSE SOUS RÉSERVE ; chacun a été compté NE
PASSE PAS, sa réserve changeant le code du test (attente muette, puis
fragment d'adresse, né de la correction de la collecte). La session tient
presque son estimation (+33), malgré deux mesures (statique, puis
Chromium) et l'intégration de `main`. Mesure complète : aucun sous-agent
sans relevé.

**Écart médian, méthode session seule** (cinq derniers clos, 0132
compris) : 0129 ×0,95, 0130 ×1,03, 0131 ×0,46, 0133 ×0,81, 0132 ×1,37,
médiane **×0,95**, sous ×1,5 : aucune ligne à relever.

**Modèles** : `claude-opus-5-5` pour la session et les trois relecteurs ;
aucun modèle d'exécution, aucune remontée.

**Décisions hors spec** : l'attente « plus aucune requête en cours » est
retirée du test (« Réalisation ») ; la garde de la collecte, les messages
nommés et la garde des largeurs viennent de la revue. Le reste est au
tranché de Jean.

## Reste

- Captures futures : un nouveau PNG ou JPG n'est pas converti d'office ;
  seul le plafond le rattrape. La conversion s'est faite par un script hors
  du dépôt (Pillow, WebP sans perte pour un PNG, q85 pour une photo).
- La démo DentalSoft reste hors du plafond (tranché 3) : 95,2 ko dans
  Chromium.
- La garde de la collecte ne voit que les `<img>` : ni image de fond CSS,
  ni `<image>` d'un SVG en ligne (aucune en http aujourd'hui, tour 2).
- Le test de poids prend de 10 s seul à 57 s sous la charge de `verifier`.
- Hook de la fusion dans `main` : premier passage rouge, `tests\relief.test.mjs` n'a pas démarré (`Error: UNKNOWN: unknown error, lstat 'C:\'`, errno -4094, Node 24.20.0), 372 tests ; même arbre vert dans le worktree (404) ; fusion annulée (aucun fichier étranger à l'index), rejouée : `ℹ tests 404`, `ℹ pass 404`, `verifier : VERT -- build 21 s, tests 150 s, check 25 s, total 196 s`, fusion `f692f01`.

**CI** : `deploy.yml` sur `f692f01` (fusion de 0132), run 52375523041, succès, 104 s (`gh run view`).
