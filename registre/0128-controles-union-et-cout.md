# 0128 — Deux contrôles : titres en double des fichiers en union, coût des chantiers clos

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 550 | 1014 | `claude-opus-5-5, claude-sonnet-5-5` |

**Origine** : migration vers le modèle vibe-coding 4.8 (registre/0126),
contrôles nouveaux du vérifieur du modèle (section « De 4.3 à 4.4 » du guide
de migration), tranchés par Jean le 2026-12-28 : « fiche à part ».

**À faire**, deux tests dans `tests/`, joués par `npm run verifier` :
1. **Titres en double** : dans chaque fichier fusionné en union
   (`.gitattributes` : `PASSATION.md`, `JOURNAL_METHODE.md`, depuis
   registre/0126), aucun titre en double sous un même parent. Une fusion en
   union peut recopier une section entière sans conflit : ce test est la
   garde qui va avec l'union.
2. **Coût des chantiers clos** : une fiche `chantier` close porte un
   `cout_reel`, un nombre (convention, registre/0000 ; à côté de
   `registre-statut`). Les fiches closes avant l'arbitrage 0111 qui ne
   l'ont pas se recensent d'abord : exception nommée ou relevé, à trancher
   avec Jean.

**Écartés au même moment** : la taille de `PASSATION.md` (4 449 octets pour
un seuil de 15 000 au modèle) et « outil absent » (`node --test` et le hook
échouent déjà).

**Coût estimé** : 550 (convention, registre/0111), somme des rôles :
- session : 150 ;
- tests : 100 ;
- code : 100 ;
- revue : 200, deux tours de 100.

Méthode : skill complète

**Branche** : `claude/chantier-0128-controles-43f789`, worktree
`.claude/worktrees/chantier-0110-registre-4f4bc8`, partie de `0a926f6`
(`origin/main`), nom `claude/chantier-*` pour les deux vitesses du hook
(registre/0106). Dépôt public, sans CI sur l'envoi d'une branche (`M71-1`
écartée, registre/0126) : le poste juge, `npm run verifier`.

## Étape 1

### Estimation

Aucun script de relevé (registre/0111, `M62-1` écartée) : écart médian
calculé à la main sur les cinq derniers clos `Méthode : skill complète`
(`grep -l "Méthode : skill complète" registre/*.md`) : 0107 ×11,26 (50 →
563), 0108 ×3,06 (50 → 153), 0115 ×4,62 (100 → 462), 0117 ×2,37 (200 →
474), 0120 ×11,47 (30 → 344) ; médiane **×4,62**. Les cinq ont été estimés
avant la règle de registre/0111 (100 par sous-agent, 150 la session) : le
rôle qui dépasse est la session, 165 à 204 relevés (0107, 0120 ; 227 pour
0127), contre 150 prévus.

Estimation par rôle, `cout_estime` gardé à 550 ; nouvelle somme **650** :
- session : 220 (0107 : 204, 0127 : 227 ; questionnaire et clôture) ;
- spec : 50 (un sous-agent sur une page) ;
- tests : 100 (série de la spec et cassures, deux agents courts) ;
- code : 100 (deux fonctions de lecture, sans dépendance) ;
- revue : 180, deux tours de 90 (0107 : 123 pour deux tours ; 0120 : 83
  au tour 2) ;
- corrections, essai, autre : 0, sans objet.

### Carte et plafonds

`python ~/.claude/skills/architecte/outils/carte.py --racine . --paires 0` :
533 fichiers, 11 blocs, 0 hors carte. Bloc touché : `tests`, 4 783 lignes
pour 7 200 (66 %), marge 2 417. Ajout estimé : 250 lignes au plus (un test
de titres d'environ 120 lignes, sur le modèle de
`tests/plafond-lignes.test.mjs`, 90 lignes en registre/0108 ; le test du
coût, une soixantaine, plus une éventuelle liste d'exceptions). Après
l'ajout : 5 033, 70 %, sous l'alerte (5 760) ; 250 reste sous la moitié de
la marge (1 208). Fichier le plus touché, `tests/registre-statut.test.mjs`,
61 lignes (`wc -l`) pour 800, ajout 100 au plus, sous la moitié de sa marge
(369). `documentation` (fiche, journal) : sans budget.

Architecte : non requis.

### Référence du modèle

`modele/verifier` du dépôt vibe-coding (`4ba623c`), cas repris :
- titres : lignes en `^#+ ` ; une clôture ```` ``` ```` ouvre et ferme un
  bloc de code, dont les lignes ne comptent pas ; le parent d'un titre est la
  suite des titres de niveau supérieur en cours ; un titre remet à zéro ceux
  des niveaux inférieurs ; double = même ligne de titre sous le même parent ;
  fichiers : ceux dont `git check-attr merge` rend `union` ;
- coût : en-tête lu par le nom des colonnes (`nature`, `statut`,
  `cout_reel`), hors blocs de code ; accents graves et espaces retirés ;
  `chantier` et statut commençant par `clos` : `cout_reel` vide refusé. Le
  modèle n'exige pas un nombre ; la fiche, si.

### Recensement des fiches closes sans `cout_reel` numérique

Commande (Git Bash) : lecture du premier tableau de chaque fiche hors
`0000`, colonnes par leur nom, puis
`grep ' | chantier | clos' | grep -vE '\| \[[0-9]+([.,][0-9]+)?\] \|'`.
128 fiches lues : 95 `chantier`, 21 `arbitrage`, 12 `defaut`. 30 fiches
`chantier` closes sans nombre seul, toutes avant 0111 :

| Valeur de `cout_reel` | Fiches |
|---|---|
| `—` (24) | 0003, 0008, 0009, 0010, 0011, 0012, 0013, 0014, 0017, 0018, 0019, 0055, 0057, 0059, 0062, 0064, 0065, 0066, 0067, 0069, 0084, 0085, 0087, 0109 |
| `non mesurable (…)` (4) | 0002, 0029, 0035, 0106 |
| nombre à espace de milliers (2) | 0090 (`1 220`), 0094 (`1 070`) |

Relevé possible ? Les transcriptions de Claude Code du projet commencent au
2026-10-07 (le plus ancien `.jsonl` sous `~/.claude/projects/*Portfolio*`) :
rien pour les 23 fiches closes du 2026-09-28 au 2026-10-01 (même relevé,
date du statut avant le 2026-10-07 : 23, après : 7) ; pour les 7 autres,
le contexte de la session à la clôture (`get_usage`, registre/0111) ne se
relit plus.

### État de référence

`node_modules` du worktree avec playwright 1.64.1, verrou à 1.65.1 :
`npm ci` (code 0), puis `npm run verifier` sur `0a926f6` :

```
verifier : 27 fichiers de tests
ℹ tests 331
ℹ pass 331
ℹ fail 0
ℹ cancelled 0
verifier : VERT -- build 12 s, tests 117 s, total 129 s
```

## Tranché

- **2026-12-28, Jean** (questionnaire, réponse question par question) :
  1. fiches anciennes sans nombre : **exception nommée**, les 28 numéros
     listés dans le test (24 `—`, 4 `non mesurable`) ;
  2. format : **espace de milliers admise** (`1 220`) : 0090 et 0094
     passent sans retouche ;
  3. le test du coût vit **dans `tests/registre-statut.test.mjs`**, qui
     réutilise sa lecture de l'en-tête.
- **2026-12-28, Jean** : spec validée (« Validée »), avec ses cas ajoutés.
  Spec écrite par un sous-agent neuf (rôle spec, `prompts/0128-spec.md`,
  114 041 tokens au harnais).

## Spec

1. **Titres en double**, `tests/titres-union.test.mjs` (neuf). Fonction pure
   `titresEnDouble(texte)` → `{ doubles, blocOuvert }` : `doubles`, liste de
   `{ titre, parent, lignes }` (lignes numérotées à partir de 1, premier
   exemplaire d'abord) ; `blocOuvert` : ligne d'une clôture jamais refermée,
   ou `null`. Lecture à part, `fichiersEnUnion()` : `git ls-files -z` passé à
   `git check-attr -z --stdin merge`, valeur `union`.
2. **Règle des titres**. Cas du modèle, repris : titre, ligne `^#+ `, niveau =
   nombre de `#` ; une clôture ```` ``` ```` en début de ligne ouvre et ferme
   un bloc dont les lignes ne comptent pas ; parent, titres en cours de niveau
   inférieur, et un titre retire ceux de son niveau et plus profonds ; double,
   même titre sous le même parent (sous deux parents : permis, `#### Bloc de
   vague` deux fois dans `JOURNAL_METHODE.md`) ; fichiers, `merge` = `union`.
   Cas ajoutés :
   - CRLF : découpe sur `\r?\n` ; une copie Windows ne change pas le verdict ;
   - espaces en fin de titre : retirées (invisibles, elles cacheraient un double) ;
   - `~~~` : clôture aussi, refermée par `~~~` seul (``` par ``` seul), comme
     au rendu ; sinon un `# commentaire` de shell ferait un faux titre ;
   - bloc non refermé en fin de fichier : échec, tout ce qui suit échapperait ;
   - titre indenté : pas un titre, comme au modèle (`^#`) ; aucun dans les deux
     fichiers (`grep -nE '^ +#' PASSATION.md JOURNAL_METHODE.md` vide) ;
   - plus de six `#` : titre de ce niveau, comme au modèle (plus strict que
     Markdown ; une copie par l'union reste une copie).
3. **Gardes et message des titres** : liste des fichiers en union non vide,
   avec `PASSATION.md` et `JOURNAL_METHODE.md`, chacun présent sur le disque
   (un `.gitattributes` mal lu rougit). Échec : `PASSATION.md:52 : « ## X »
   sous « # Passation », déjà ligne 36 : une fusion en union a recopié la
   section ; garder un seul exemplaire (réunir les contenus), supprimer l'autre.`
4. **Coût des chantiers clos**, dans `tests/registre-statut.test.mjs`
   (tranché 3). Lecture partagée `enTete(texte)` → `{ colonnes }` (Map nom →
   valeur, accents graves et espaces bordantes retirés) ou `{ refus }`, premier
   tableau hors blocs de code (modèle) ; `statutDe` la réutilise, messages
   inchangés (seule `0000`, exclue, a un bloc avant son tableau). Fonction pure
   `coutDe(texte)` → `{ verdict, valeur }`, verdict `sans objet`, `chiffré`,
   `vide`, `pas un nombre` ou `pas de colonne`.
5. **Règle du coût**. Cas du modèle, repris : colonnes par leur nom
   (`nature`, `statut`, `cout_reel`) ; hors blocs de code ; accents graves et
   espaces retirés ; `chantier` dont le statut commence par `clos` : vide
   refusé ; toute autre fiche : `sans objet`. De la fiche : un nombre,
   `^[1-9]\d*$` ou `^[1-9]\d{0,2}( \d{3})+$` (tranché 2). Cas ajoutés :
   - CRLF : découpe sur `\r?\n`, déjà en place ;
   - sans colonne `cout_reel`, chantier clos : refusé, sinon il passerait sans
     bruit ; les 94 chantiers clos l'ont (relevé du 2026-12-28) ;
   - espace insécable (U+00A0, U+202F) entre milliers : admise comme l'espace,
     invisible à la relecture (un refus serait un rouge incompris) ;
   - décimal (`1,5`, `1.220`) : refusé ; milliers entiers à la convention, et
     `1,220` se lit 1,22 ou 1 220 ;
   - zéro (`0`, `012`) : refusé ; aucun chantier ne coûte zéro (bouche-trou) ;
   - `514 (revue)`, `12 34`, `1  220` : refusés, « un nombre seul » (0000).
6. **Exceptions nommées**, Map numéro → source `registre/0128, tranché 1`,
   28 entrées : `—` (24) : 0003, 0008, 0009, 0010, 0011, 0012, 0013, 0014,
   0017, 0018, 0019, 0055, 0057, 0059, 0062, 0064, 0065, 0066, 0067, 0069,
   0084, 0085, 0087, 0109 ; `non mesurable` (4) : 0002, 0029, 0035, 0106.
   Valeur admise : non vide, sans chiffre (vide refusé, modèle). Garde, comme
   `tests/plafond-lignes.test.mjs` (registre/0108) : fiche présente,
   `chantier`, close, valeur admise, sinon « exception caduque, à retirer du
   test ». Échec : `registre/NNNN-….md : chantier clos, cout_reel « — » :
   relever le coût réel (compteurs de l'outil à la clôture, registre/0111),
   en nombre seul (1 220 admis).`
7. **Contrôle de masse** (analyse de texte) : `mulberry32` écrit dans le test,
   sans dépendance, graine fixe 128, 500 cas par contrôle. Titres : document
   tiré (niveaux 1 à 7, frères distincts, homonymes sous parents différents,
   blocs ``` et `~~~` contenant des titres, fins LF ou CRLF, espaces finales) :
   aucun double ; une section tirée recopiée juste après elle-même, comme
   l'union : un double exactement, aux lignes et sous le parent prévus. Coût :
   en-tête tiré (ordre, colonnes en plus, accents graves ou non), nature,
   statut et valeur par famille (entier, milliers à espace ou insécable,
   groupes faux, décimal, zéro, texte, vide, nombre et texte) : `coutDe` rend
   le verdict de la famille. Plus un cas inventé par puce des points 2 et 5.
8. **Structure** : bloc `tests` de `blocs.json`, départ 4 783 lignes, plafond
   7 200 inchangé. Ajout prévu 320 au plus (titres 180 ; `registre-statut`
   +140, de 61 à 200) : 5 103, 71 %, sous l'alerte (5 760), au-delà des 250
   de la carte à cause de la masse. Option retenue : les deux contrôles dans
   `tests`, sans module neuf (la lecture d'en-tête n'a qu'un lecteur).

**Critères d'acceptation** :
- `node --test tests/titres-union.test.mjs tests/registre-statut.test.mjs` :
  code 0 sur le dépôt.
- Sur une copie jetable (`git worktree add --detach "$TEMP/c0128" HEAD`),
  une cassure à la fois, la même commande rend code 1 et cite :
  section `## 2026-11-09 22:10 — …` de `PASSATION.md` recopiée en fin de
  fichier → la ligne de la copie ; `cout_reel` de 0127 vidé → 0127 ;
  `cout_reel` de 0003 passé de `—` à `120` → 0003, exception caduque ; ligne
  `PASSATION.md merge=union` retirée de `.gitattributes` → garde de l'union.
- `npm run verifier` : VERT, plus de 331 tests, `fail 0`.
- `python ~/.claude/skills/architecte/outils/carte.py --racine . --paires 0` :
  code 0, 0 hors carte, `tests` sous 5 760 ; `wc -l` des deux fichiers de
  test : chacun sous 500.

## Tests et code

- **Tests** (sous-agent neuf, `claude-sonnet-5-5`, `prompts/0128-tests.md`,
  107 768 tokens au harnais) : `tests/titres-union.test.mjs` (neuf) et
  `tests/registre-statut.test.mjs`, fonctions en souches. Sur les souches :
  38 tests, 16 verts, 22 rouges, chacun par une assertion (comportement
  absent), aucun par un import ou un nom.
- **Mise en commun** : `mulberry32` écrit deux fois par l'agent des tests,
  une par fichier (deuxième cas d'une même logique) ; la session l'a mise dans
  `tests/outils.mjs` (export, 15 lignes), avant le code. Pas de commit de
  refacto à part : le hook joue les tests du disque et refuse un commit aux
  souches rouges ; pour la même raison, pas de point d'étape avant l'agent du
  code. Après : 38 tests, 16 verts, 22 rouges, inchangés.
- **Code** (sous-agent neuf, `claude-sonnet-5-5`, `prompts/0128-code.md`,
  87 390 tokens au harnais) : corps de `titresEnDouble`, `enTete`,
  `coutDe` ; 38 tests, 38 verts. Choix hors plan rendus : `parent` est le
  titre parent immédiat en chaîne (`''` sans parent), la clé de comparaison
  prend toute la chaîne des parents ; un titre en trois exemplaires donne une
  paire [premier, copie] par copie ; `enTete` refait en ligne le saut des
  blocs de code (deux fichiers de test indépendants) ; `coutDe` rend
  `sans objet` quand `enTete` refuse. Aucun test touché.
- Commit `c826ea2` : hook en vitesse rapide, 358 tests, 358 verts
  (`verifier : VERT -- build 33 s, tests 12 s, total 45 s`).
- Lignes (`wc -l`) : `tests/titres-union.test.mjs` 214,
  `tests/registre-statut.test.mjs` 235 (61 avant), `tests/outils.mjs` 225
  (210 avant) ; ajout 403 pour 320 prévus.

## Cassures et contrôle de masse

Agent neuf, rôle tests (`claude-sonnet-5-5`, `prompts/0128-cassures.md`,
111 855 tokens au harnais), sur `c826ea2`. Chaque cassure rétablie octet pour
octet (`git diff --exit-code -- tests/` en 0). 29 cassures, 4 non vues,
chacune couverte par un test ajouté, rouge sur sa cassure et vert sur le code
intact ; 3 mutants équivalents. Aucune famille sans objet.

| Famille | Fonction | Cassure (fichier:ligne, remplacement) | Test qui rougit |
|---|---|---|---|
| 1 bornes | titresEnDouble | titres-union:40, `p.niveau < niveau` → `<=` | 11 tests, dont « même titre sous le même parent » |
| 1 | titresEnDouble | titres-union:37, `/^#+ /` → `/^#{1,6} /` | « plus de six # », masse « section feuille » |
| 1 | titresEnDouble | titres-union:39, `indexOf(' ')` → `+1` | aucun : équivalent, seul l'ordre des niveaux compte |
| 1 | coutDe | registre-statut:62, `[1-9]\d*` → `\d*` | « décimal, zéro… », masse |
| 1 | coutDe | registre-statut:62, `\d{0,2}( \d{3})+` → `( \d{2,3})+` | « … mauvais groupes », masse |
| 1 | enTete | registre-statut:40, `hors[debut+2]` → `debut+1` | 14 tests |
| 2 absent | titresEnDouble | titres-union:25, `split(/\r?\n/)` → `split('\n')` | aucun : équivalent, `trimEnd` retire le `\r`, clôtures lues en début de ligne |
| 2 | enTete | registre-statut:38, retrait de `debut < 0 \|\|` | aucun : équivalent, sans tableau `hors[1]` ne commence pas par `\|` |
| 2 | enTete | registre-statut:38, garde de la ligne de valeurs → `false` | non vue, ajouté : « enTete : en-tête sans ligne de valeurs, refus nommé » |
| 2 | coutDe | registre-statut:60, branche `vide` retirée | « cout_reel vide », « CRLF », masse |
| 2 | coutDe | registre-statut:58, branche `pas de colonne` retirée | « sans colonne cout_reel », masse |
| 3 combinés | titresEnDouble | titres-union:43, `else vus.set` → `; vus.set` | non vue, ajouté : « trois exemplaires : deux doubles, chacun renvoyé au premier exemplaire » |
| 3 | titresEnDouble | titres-union:41, clé réduite au dernier parent | les deux masses |
| 3 | enTete | registre-statut:41, `valeurs[i]` → `valeurs[0]` | 14 tests |
| 4 branches | titresEnDouble | titres-union:27, branche `~~~` retirée | 5 tests |
| 4 | enTete | registre-statut:32, branche `~~~` retirée | « un tableau dans un bloc de code ne compte pas » |
| 4 | titresEnDouble | titres-union:46, `blocOuvert` → `null` | « bloc non refermé… » |
| 4 | titresEnDouble | titres-union:29, `marque === cloture` → `marque` | « n'est refermée que par », masses |
| 4 | coutDe | registre-statut:55, retrait de `!colonnes \|\|` | non vue, ajouté : « coût : une fiche sans tableau est sans objet » |
| 4 | coutDe | registre-statut:55, test de `nature` retiré | « sans objet », dépôt, masse |
| 4 | coutDe | registre-statut:55, `clos` neutralisé | idem |
| gardes | fautesGarde | titres-union:66, `length === 0` → `< 0` | non vue, ajouté : « garde : liste vide, la faute dit que .gitattributes est mal lu » |
| gardes | fautesGarde | titres-union:67, `!fichiers.includes(f)` → `false` | « PASSATION.md ou JOURNAL_METHODE.md absents » |
| gardes | fautesGarde | titres-union:68, `!existe(f)` → `false` | « fichier en union absent du disque » |
| gardes | fichiersEnUnion | titres-union:55, `'union'` → `'set'` | contrôle du dépôt |
| gardes | fautesExceptions | registre-statut:181, retrait de `!/\d/` | « garde des exceptions… » |
| gardes | fautesExceptions | registre-statut:181, retrait de `v !== ''` | « garde des exceptions… » |
| gardes | fautesExceptions | registre-statut:181, `startsWith('clos')` → `true` | « garde des exceptions… » |

Famille 5, geste réel (dépôt git jetable, `PASSATION.md merge=union`, la
fonction recopiée telle quelle dans un script) :
- même section ajoutée **en fin de fichier** par deux branches : git voit un
  ajout identique, aucune recopie, `doubles: []` ;
- même titre, corps différents : pas de titre recopié, les corps se mêlent
  sous une seule section, `doubles: []` (hors de portée du contrôle) ;
- même section ajoutée **à deux endroits** (fin, et avant `## Z`) : l'union la
  recopie, `{"titre":"## Section A","parent":"# Passation","lignes":[6,12]}` :
  le cas que garde le contrôle.

Critères de la spec, copie jetable (`git worktree add --detach`, retirée) :
| Cassure de données | Code | Message |
|---|---|---|
| section `## 2026-11-09 22:10 — …` recopiée en fin de `PASSATION.md` | 1 | `PASSATION.md:74 : « ## 2026-11-09 22:10 — File d'outillage v4 (discussion maître) » sous « # Passation », déjà ligne 36 : …` |
| `cout_reel` de 0127 vidé | 1 | `registre/0127-blocs-json-architecte.md : chantier clos, cout_reel «  » : relever le coût réel …` |
| `cout_reel` de 0003 : `—` → `120` | 1 | `registre/0003 : exception caduque, à retirer du test (registre/0128, tranché 1)` |
| `PASSATION.md merge=union` retiré | 1 | `PASSATION.md n'est plus en union` |

Contrôle de masse, graine 128, 500 cas chacun, verts :
`node --test tests/titres-union.test.mjs tests/registre-statut.test.mjs` :
« 500 documents tirés n'ont aucun double ni bloc ouvert », « une section
feuille recopiée après elle-même fait un double… », « coutDe rend le verdict
de la famille sur 500 fiches tirées ». Après les ajouts : 42 tests, 42 verts.

## Revue

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, `prompts/0128-revue.md`,
119 144 tokens au harnais), complet, sur `8d59093` ; avant lui,
`npm run verifier` sur `8d59093` : `371 tests, 371 verts`,
`verifier : VERT -- build 15 s, tests 164 s, total 179 s`. Verdict
**NE PASSE PAS** :
1. défaut : `fautesExceptions` lisait `colonnes.get('statut').startsWith`
   sans garde : une fiche d'exception sans colonne `statut` levait une
   `TypeError` et arrêtait le contrôle du dépôt avant sa boucle ;
2. à 5. tests manquants : boucle des titres du dépôt (bloc ouvert ignoré),
   boucle du coût du dépôt (`v === 'chiffré'` → `v !== 'vide'` non vu),
   `enTete` sans `.trim()` dans les accents graves, `enTete` sur une ligne de
   valeurs courte. Famille manquante au tableau des cassures : les boucles
   qui contrôlent le dépôt.

Remarques non bloquantes : clôture ```` ```sh ```` lue comme fermante
(au « Reste ») ; colonnes en double gardées à la dernière (cas artificiel) ;
deux instructions sur une ligne (corrigé) ; mélange du contrôle de masse non
uniforme, sans effet sur le verdict.

**Corrections** (session, petite correction : deux fichiers de test,
quelques lignes, pas de relais) :
- la garde : toute colonne lue par `fautesExceptions` peut manquer,
  `(colonnes.get('statut') ?? '')`, comme `coutDe` ; autres chemins cherchés :
  `coutDe` et `statutDe` lisent déjà sans lever ; deux cas ajoutés au test de
  la garde (sans colonne `statut`, en-tête réduit) ;
- les deux boucles du dépôt deviennent des fonctions pures,
  `fautesTitres(fichiers, lire)` et `fautesCouts(lues, exceptions)`, chacune
  avec son test sur des textes inventés ;
- un test pour `enTete` : `` ` 514 ` `` chiffré, ligne de valeurs courte lue
  `vide` ;
- les deux retours à la ligne perdus.

Rejeu des cinq cassures du relecteur (script, chaque fichier rétabli) :
chacune rougit 1 test ; code intact : 45 tests, 45 verts (contrôles de masse
compris). `wc -l` : `tests/titres-union.test.mjs` 238,
`tests/registre-statut.test.mjs` 273.

**Tour 2** (agent neuf, rôle revue, `claude-opus-5-5`, `prompts/0128-revue-2.md`,
100 847 tokens au harnais), ciblé sur les corrections, sur `dd1a47a` ; avant
lui, `npm run verifier` sur `dd1a47a` : `374 tests, 374 verts`,
`verifier : VERT -- build 11 s, tests 126 s, total 138 s`. Verdict rendu
**PASSE SOUS RÉSERVE** (« code juste ») : les cinq problèmes du tour 1
corrigés à la garde, autres lectures de colonne gardées ; trois cassures non
vues :
1. `colonnes?.get('cout_reel') ?? ''` → `?? '—'` : une exception sans colonne
   `cout_reel` passait ;
2. l'assemblage du test du registre sans `fautesExceptions` restait vert ;
3. l'assemblage du test de l'union sans `fautesGarde` (ou avec
   `presents.slice(1)`) restait vert.

Les tests des cassures 2 et 3 demandent d'extraire l'assemblage en fonction
(`fautesRegistre`, `fautesUnion`) : du code change, le tour **compte comme
NE PASSE PAS** (skill `chantier`, « Après PASSE SOUS RÉSERVE »). Remarques non
bloquantes : un cas de la garde en double d'un autre (gardé, il documente
l'en-tête réduit) ; deux fautes du test de `fautesCouts` vérifiées par leur
numéro seul.

**Corrections** (session) : un cas `cout_reel` absent au test de la garde ;
`fautesRegistre(lues, lire, exceptions)` et `fautesUnion(union, existe, lire)`,
chacune avec son test sur des entrées inventées (exception caduque et coût
manquant ; liste sans `JOURNAL_METHODE.md`, fichier absent jamais lu, doubles
de deux fichiers) ; les tests du dépôt passent par elles. Rejeu (script,
fichiers rétablis) : les quatre cassures du tour 2 et les cinq du tour 1
rougissent toutes (1 ou 2 tests chacune) ; code intact : 47 tests, 47 verts.
`wc -l` : `tests/titres-union.test.mjs` 245, `tests/registre-statut.test.mjs`
285.

**Tour 3** (agent neuf, rôle revue, `claude-opus-5-5`, `prompts/0128-revue-3.md`,
102 674 tokens au harnais), ciblé sur les corrections du tour 2, sur
`1104e0e` ; avant lui, `npm run verifier` sur `1104e0e` : `376 tests, 376
verts`, `verifier : VERT -- build 10 s, tests 127 s, total 138 s`. Verdict
**PASSE SOUS RÉSERVE** (« code juste ») : les problèmes du tour 2 corrigés à
la garde, `fautesRegistre` et `fautesUnion` aux mêmes messages, ordre et
verdict ; une lecture de colonne non tenue par un test, dans `coutDe`
(`(colonnes.get('statut') ?? '')` remplacé par sa lecture nue ou par
`?? 'clos'` : 47 verts). Remarques non bloquantes : le test de `fautesUnion`
vérifie le premier mot de chaque faute ; le passage des exceptions à
`fautesCouts` n'était tenu que par le test du dépôt.

**Après la réserve** (session, aucun code changé, pas de nouveau tour) : un
cas `chantier` sans colonne `statut` au test « sans objet » de `coutDe` ; une
exception non chiffrée (`—`) qui doit passer, au test de `fautesRegistre`.
Rejeu des douze cassures des trois tours (script, fichiers rétablis) : toutes
rougissent (1 ou 2 tests) ; code intact : 47 tests, 47 verts.

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | NE PASSE PAS | complet, sur `8d59093` | 1 (garde des exceptions sans colonne `statut`) | 4 | 0 |
| 2 | NE PASSE PAS | ciblé, sur `dd1a47a` ; rendu PASSE SOUS RÉSERVE, compté NE PASSE PAS (l'assemblage extrait pour être testé) | 0 | 3 | 3 (colonne absente de la garde ; assemblage des boucles du dépôt, famille manquante du tour 1) |
| 3 | PASSE SOUS RÉSERVE | ciblé, sur `1104e0e` | 0 | 1 | 1 (colonne absente, dans `coutDe`) |

## Clôture

**Coût réel : 1014** (milliers de tokens, convention de registre/0111) :
contexte de la session au relevé de clôture, 271 (`get_usage` : 270 545
tokens, relevé avant l'écriture de cette section), plus chaque sous-agent au
harnais.

| Rôle | Estimé (550 ; nouvelle somme 650) | Réel |
|---|---|---|
| session | 150 (220) | 271 (270 545) |
| spec | 0 (50) | 114 (114 041) |
| tests | 100 | 220 : série de la spec, 108 (107 768) ; cassures, 112 (111 855) |
| code | 100 | 87 (87 390) |
| revue | 200, deux tours (180) | 323 en trois tours : 119 (119 144), 101 (100 847), 103 (102 674) |
| corrections | 0 | 0 (faites par la session, comptées dans son contexte) |
| total | 550 (650) | 1014, écart ×1,84 (×1,56 sur la nouvelle somme) |

**Cause de l'écart** : la revue a pris trois tours au lieu de deux (+143 sur
les 180 de la nouvelle somme), les tours 2 et 3 venant de la même famille
(une lecture de colonne qui peut manquer, l'assemblage des contrôles du
dépôt) ; les tests ont coûté deux agents, la série de la spec et les
cassures, chacun au prix d'un sous-agent entier (+120) ; la spec par un
sous-agent manquait à l'estimation d'origine (+114) ; la session dépasse sa
nouvelle somme de 51 (recensement, deux questionnaires, quatre verifiers
complets). Le code seul est sous son estimation. Mesure complète : aucun
sous-agent sans relevé.

**Écart médian, méthode skill complète** (cinq derniers clos, 0128 compris,
calculé à la main) : 0108 ×3,06, 0115 ×4,62, 0117 ×2,37, 0120 ×11,47, 0128
×1,84 ; médiane **×3,06** (avant 0128 : ×4,62). Au-delà de ×1,5 : les quatre
autres fiches sont estimées avant la règle de registre/0111 ; par rôle, ce
sont la revue et les tests qui dépassent ici. Pour un chantier de code
`skill complète` : prévoir trois tours de revue de 100, et deux agents de
tests (spec, cassures).

**Modèles** : `claude-opus-5-5` pour la session, la spec et les trois
revues ; `claude-sonnet-5-5` pour les tests, les cassures et le code ; aucune
remontée.

**Mise en commun** : `mulberry32` dans `tests/outils.mjs` (15 lignes, faite
avant le code, sans commit à part : hook rouge aux souches) ; aucun
remplacement hors des fichiers du chantier, aucun refusé.

**Plafond** : bloc `tests` remesuré
(`python ~/.claude/skills/architecte/outils/carte.py --racine . --paires 0`,
sur `1104e0e`) : 5 267 lignes pour 7 200 (73 %), sous l'alerte (5 760) ;
ajout réel 484 lignes pour 250 prévus à l'étape 1 et 320 à la spec (masse,
puis tests de l'assemblage) ; 0 hors carte, code 0. Fichiers :
`tests/titres-union.test.mjs` 245, `tests/registre-statut.test.mjs` 286,
sous 500.

**Décisions hors spec** : le parent d'un double rendu comme le titre parent
immédiat (choix du code) ; l'assemblage des deux contrôles du dépôt extrait en
fonctions (`fautesTitres`, `fautesCouts`, `fautesRegistre`, `fautesUnion`)
pour être testé, à la demande des revues.

**CI** : aucune sur l'envoi d'une branche (`M71-1` écartée) ; `deploy.yml`
sur `0a926f6` (fusion de 0127), run 52306167431, succès, 94 s
(`gh run list --workflow deploy.yml`) ; celui de la fusion de 0128 se relève à
la vague suivante.

## Reste

- Clôture avec langue (```` ```sh ````) : `titresEnDouble` et `enTete` la
  lisent comme une fermeture (`startsWith`), règle du modèle ; au rendu
  Markdown, une clôture fermante n'a pas de langue. Faux vert et faux rouge
  possibles (revue, tour 1), aucun cas dans `PASSATION.md` ni
  `JOURNAL_METHODE.md` aujourd'hui. À trancher par Jean si un fichier en union
  reçoit des blocs de code.
- `enTete` garde la dernière de deux colonnes homonymes (l'ancien
  `indexOf`, la première) : cas artificiel, non testé.
- Le mélange des colonnes du contrôle de masse (`sort(() => a() - 0.5)`) n'est
  pas uniforme ; sans effet sur le verdict.
