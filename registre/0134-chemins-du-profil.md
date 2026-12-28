# 0134 — Chemins du profil hors du dépôt

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 510 | 545 | `claude-opus-5-5` |

**Origine** : registre/0126, « Reste » (relevé par la relecture du tour 2) :
le chemin complet du profil Windows du poste est écrit dans des fichiers du
dépôt public ; la passation de la discussion maître (`0157517`) en compte 59
fichiers. Décision de Jean, 2026-12-28, transmise par la session maître :
« Chantier de nettoyage ». Le nom de Jean est public sur le site ; le
chantier retire le chemin, pas le nom.

**But** : aucun fichier suivi ne contient de chemin absolu de profil ; un test
de `npm run verifier` l'empêche de revenir.

**Cadre** : les fiches closes du registre et les briefs de `prompts/` ne
changent que dans ce cadre (chemins seuls, sens de chaque phrase intact) ;
`PASSATION.md`, de même, ne change que par ses chemins. Dans ce dépôt, `~`
désigne le dossier du profil (dans une commande PowerShell : `$HOME`).

**Limite assumée** : l'historique git garde les anciens chemins. Il n'est pas
réécrit (ni `push --force`, ni filter-repo) : le dépôt est public, ses
clones et la publication Pages en dépendent.

**Coût estimé** : 510 (convention, registre/0111), somme des rôles :
- session : 250 (relevé, remplacement par script de 93 occurrences, un
  test, fusion, CI ; 0133 : 257 pour cinq points) ;
- autre : 60, le regard neuf de la skill architecte (bloc `tests` à
  l'alerte), ordre de grandeur, aucune médiane ;
- revue : 200, deux tours prévus de 100 (chantier de code ; 0133 : 146 pour
  un tour) ;
- spec, tests, code, corrections, essai : 0 (la session écrit test et
  remplacements, comme 0133).

Méthode : session seule (la session écrit le test et les remplacements ; s'y
ajoutent le regard neuf et la relecture par des sous-agents neufs)

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03), 0131
(×0,46), 0133 (×0,81) : ×0,88, sous ×1,5 : aucune ligne relevée.

**Branche** : `claude/chantier-0134-chemins-14aad1`, partie de `0157517`
(`origin/main`), worktree `.claude/worktrees/chantier-0116-matrice-654181`.
Dépôt public, aucune CI de branche : le poste juge par `npm run verifier`,
puis `deploy.yml` sur `main`. Aucune autre session n'écrit dans le dépôt.

## Relevé

Script de la session (scratchpad), qui lit chaque fichier de `git ls-files`
en octets, binaires compris, et range chaque début de chemin de profil
(lecteur, deux-points, `Users`, barres simples ou doublées ; forme Git Bash
`/c/Users/<nom>` ; forme des dossiers de projet de l'agent, lecteur, deux tirets,
`Users-`) d'après le dossier qui suit le nom, sur `0157517` :

```
558 fichiers suivis, dont 22 binaires ; 93 occurrences dans 61 fichiers (0 binaires)
  37   36 fichier(s)  dépôt et worktrees (Portfolio)
  15   15 fichier(s)  configuration de l'agent (.claude)
  12   12 fichier(s)  scratchpad de session (AppData\Local\Temp)
  10    7 fichier(s)  outils durables (.local)
   6    6 fichier(s)  fichiers de travail hors dépôt (.portfolio)
   3    3 fichier(s)  fichier personnel (Bureau, Téléchargements)
   2    2 fichier(s)  profil seul ou abrégé
   2    2 fichier(s)  autre dossier du profil (uservoice)
   2    1 fichier(s)  autre dossier sous AppData
   1    1 fichier(s)  autre dossier du profil (claude-config)
   1    1 fichier(s)  autre dossier du profil (auditcontenu)
   1    1 fichier(s)  scratchpad de session (AppData\Local\Temp), nom court
   1    1 fichier(s)  dossier de projet Claude (C--Users-<nom>)
```

Par dossier (`git grep -l` du motif, premier dossier) : `prompts/` 53,
`registre/` 7 (0121, 0124, 0127, 0130, 0131, 0132, 0133), `PASSATION.md` 1.
`JOURNAL_METHODE.md` n'en contient aucun : son seul `~1` est `HEAD~1`. La
forme Git Bash n'apparaît nulle part ; le nom court et la forme des dossiers
de projet, une fois, dans le même chemin (`prompts/8-relief-integration.md`).
Deux chemins sont coupés en fin de ligne (`registre/0124`, l. 106-107 ;
`prompts/0128-revue.md`, l. 30). Aucun binaire n'en contient (`git grep -a`).

**Remplacements prévus**, par sorte :
- profil, `.claude`, `.local`, `.portfolio`, worktrees, dossiers voisins
  (`UserVoice`, `AuditContenu`, `claude-config`), `AppData\Local\ms-playwright` :
  `~\…`, le reste du chemin inchangé ;
- scratchpad d'une session close : « le scratchpad de la session », le
  sous-dossier nommé s'il y en a un ;
- fichiers personnels (CV sur le Bureau, présentation dans les
  Téléchargements) : leur description, sans chemin ni nom de fichier ;
- « espace dans le chemin du profil » pour la mention du profil seul.

## Carte des blocs

`python "~\.claude\skills\architecte\outils\carte.py" --racine .` sur
`0157517` : code 0, « Hors carte : aucun fichier », 558 fichiers.

| bloc touché | mesure | plafond | marge (moitié) | ajout estimé |
|---|---|---|---|---|
| tests | 5 710 lignes, 79 % | 7 200 (alerte 5 760) | 1 490 (745) | +50 à +55 (un test ; comparables `outillage-sans-tests` 55 l., `police` 58 l.) |
| documentation | 19 180 lignes | sans budget, 800 par fichier | — | ±0 (remplacements) |
| registre (fiche) | — | 800 par fichier | — | +250 (cette fiche) |

Fichiers touchés les plus longs : aucun au-delà de 573 lignes
(`prompts/9-dentalsoft-revision-editoriale.md`, non touché) ; les
remplacements ne changent pas le nombre de lignes à plus d'une près.

L'ajout mène `tests` à 5 760-5 765 lignes, l'alerte (80 %) :
**architecte : appelée, alerte du bloc `tests`**. Aucune refacto en attente
inscrite sur ses fichiers (`git grep -n -i -E '^\s*-.*remplacer ' --
registre` : seule `registre/0113`, hors bloc).

## État de référence

`npm run verifier` sur `0157517`, après `npm ci` : `verifier : VERT --
build 14 s, tests 99 s, check 26 s, total 139 s`, `ℹ tests 404`, `ℹ pass
404`, `ℹ fail 0`. Dernière CI de `main` : « Publier sur GitHub Pages » 52378959693 sur `0157517`, verte.

## Avis d'architecte

**Prévoir** : un test neuf dans `tests/` (+50 à +55 lignes) ; bloc `tests` de
5 710 à 5 760-5 765 lignes sur 7 200, l'alerte (80 %) ; `outillage` non
touché (`ops/verifier.mjs:81` lit `ls-files --others`, autre logique). La
lecture `git ls-files -z` existe déjà en trois copies dans `tests/` :
`plafond-lignes.test.mjs` (`fichiersSuivis()`, l. 39-47),
`titres-union.test.mjs:40`, `produits.test.mjs:32` (helper `git()`, l.
25-29, un seul usage) ; le test neuf serait la quatrième.

**Décider**, options chiffrées par le regard neuf (agent neuf, rôle autre,
78 128 tokens au harnais ; mesures par `(Get-Content <f>).Count`) :

| option | `tests` prévu | fichiers | effet |
|---|---|---|---|
| A. fichier neuf, sa propre lecture | 5 763, 80,0 % (alerte) | 1 neuf | quatrième copie ; sous l'alerte seulement en relevant le budget (7 600 : 75,8 %) |
| B. `fichiersSuivis()` mise en commun dans `tests/outils.mjs`, puis fichier neuf | 5 750, 79,9 % | 3 modifiés, 1 neuf | une seule lecture ; `produits` perd son message sur l'échec de git (exception d'`execFileSync` à la place) ; 10 lignes de marge avant l'alerte |
| C. test ajouté à `plafond-lignes.test.mjs` | 5 740, 79,7 % | 1 | deux idées dans un fichier, règle des chemins dure à trouver |

**Le regard neuf** recommande B : la mise en commun est due (quatrième cas),
une idée par fichier, aucun plafond relevé. La session est d'accord : B,
posée à Jean au questionnaire (prévision au seuil).

## Tranché

Jean, 2026-12-28, questionnaire (« question par question »), chaque fois
l'option recommandée :

1. **Budget tests** : « Mise en commun » (option B de l'avis) :
   `fichiersSuivis()` dans `tests/outils.mjs`, puis un fichier de test neuf ;
   aucun budget relevé.
2. **Binaires** : « Les lire aussi » : chaque fichier suivi lu en octets.
3. **Motif** : « Large, modèles permis » : lecteur et `Users` (barres
   `\` ou `/`, simples ou doublées), `/c/Users/<nom>`, `/mnt/c/Users/<nom>`, forme
   des dossiers de l'agent (lecteur, deux tirets, `Users-`), nom court en
   `~1` compris ; exception nommée dans le test : un nom qui commence par
   `<`, `%`, `$` ou `{` (modèle, pas un nom).

## Spec

1. **Mise en commun** (commit à part, comportement inchangé) :
   `fichiersSuivis()` (chemins de `git ls-files -z` depuis `RACINE`) passe
   dans `tests/outils.mjs` ; `tests/plafond-lignes.test.mjs`,
   `tests/titres-union.test.mjs` et `tests/produits.test.mjs` l'appellent.
   Critère : aucune assertion changée ; ces trois fichiers verts avant et
   après ; `git grep -n "ls-files" tests` ne rend plus que `tests/outils.mjs`
   et des commentaires.
2. **Remplacements** (relevé, ci-dessus) : critère, le motif du test ne
   trouve rien dans aucun fichier suivi ; le sens de chaque phrase reste
   (diff relu) ; aucun nom de fichier personnel ne reste.
3. **Test** `tests/chemins-profil.test.mjs` : lit en octets chaque fichier
   suivi présent sur le disque, binaires compris, et échoue en nommant
   `fichier:ligne` et la forme trouvée, sans recopier le nom. Le motif est
   générique (aucun nom dans le dépôt) ; ses cas se bâtissent par morceaux,
   pour que le fichier du test ne se refuse pas lui-même. Cas : chaque forme
   du tranché 3 refusée, en minuscules aussi, nom court et chemin coupé en
   fin de ligne compris ; permis : `~\…`, les modèles `<nom>`, `%USERNAME%`,
   `$env:USERNAME`, `{user}`, `C:\Program Files`, `HEAD~1`. Critères : rouge
   sur le dépôt d'avant les remplacements et sur un cas injecté dans un
   fichier suivi ; vert après.
4. **Contrôle de masse** (analyse de texte) : des textes tirés à graine fixe
   (`mulberry32`), faits de morceaux de chemins, comparés à une version
   naïve du motif écrite sans expression régulière.

Spec validée par Jean, 2026-12-28 (« Valider »).

## Point 1 : mise en commun

Commit `c9aab52`, à part : `fichiersSuivis()` dans `tests/outils.mjs` (+7),
appelée par `plafond-lignes` (−11 : fonction et import retirés),
`produits` (−6 : helper `git()` retiré, un seul usage) et `titres-union`
(une ligne remplacée ; `check-attr --stdin` reçoit les chemins terminés par
`\0`). Les trois fichiers : `ℹ tests 37`, `ℹ pass 37` après ; verts à l'état
de référence. `git grep -n "ls-files" tests` : `tests/outils.mjs:18` et deux
commentaires, plus le message d'`assert` de `produits`. Seule assertion
retirée : celle du helper de `produits` sur le code de retour de git ;
`execFileSync` lève l'erreur de git à sa place. Hook du commit : `VERT --
build 8 s, tests 11 s, total 19 s`, `ℹ pass 387`.

## Point 2 : remplacements

Script de la session (scratchpad), qui applique d'abord les cas
particuliers, puis `~\` à la place du lecteur, de `Users` et du nom : « 61
fichiers lus, 92 remplacements » (93 occurrences : la maquette de
`prompts/8-relief-integration.md` en portait deux dans un même chemin).
`git diff --numstat` sur ces 61 fichiers : autant de lignes ajoutées que
retirées dans chacun. Cas particuliers, relus dans le diff :
- dix scratchpads de sessions closes : « le scratchpad de la session », ou
  « `revue-0130`, dans le scratchpad de la session » quand un sous-dossier
  est nommé ;
- la maquette de `8-relief-integration` (nom court, dossier de projet de
  l'agent) : « `maquette/maquette.css`, dans le scratchpad de la session qui
  l'a validée » ;
- le CV (`7-regard-rh`, `7-regard-recruteur-3`) : « son CV, un fichier Word
  personnel hors du dépôt », sans chemin ni nom de fichier ;
- la présentation (`9-usecase-dentalsoft`) : « la présentation DentalSoft
  téléchargée par Jean (fichier HTML hors du dépôt) » ;
- le profil seul (`0128-revue`, l. 30) : « dans le chemin du profil » ;
- le chemin coupé de `registre/0124` (l. 106-107) : réuni en
  `~\.local\share\ms-playwright`, la coupe déplacée après lui.

Après : `git grep -n -i -P` des formes du tranché 3 (noms seulement, hors
modèles) : rien, code 1 ; le relevé de la session ne trouve plus que les
mentions de formes de cette fiche, sans nom.

## Point 3 : test

`tests/chemins-profil.test.mjs` (85 lignes) : le motif, la lecture des
fichiers suivis en octets (`latin1`), trois cas.
- Sur le dépôt d'avant les remplacements : `ℹ pass 2`, `ℹ fail 1`, 94
  fautes (les 93 relevées, plus une mention de cette fiche, corrigée).
- Cas injectés, puis rétablis par `git restore` : une ligne
  `<lecteur>:\Users\<un nom>\Documents` dans `prompts/9-verifier.md` et
  `/mnt/c/Users/<un nom>` entre deux octets nuls à la fin de
  `public/og/apercu.png` : `ℹ fail 1`, « prompts/9-verifier.md:65 » (forme du lecteur) et
  « public/og/apercu.png:139 » (forme WSL), le nom remplacé par « … ». Le
  `git restore` a aussi défait le remplacement de `9-verifier.md`, refait
  par le script (« 1 fichiers lus, 1 remplacements »).
- Après : `ℹ tests 3`, `ℹ pass 3`.

Contrôle de masse : `node --test tests/chemins-profil.test.mjs`, cas
« masse : 4 000 textes tirés » (graine 134 ; 1 à 12 morceaux parmi 23 :
lecteurs, barres simples et doublées, `Users`, tirets, `mnt`, lettres, `~1`,
débuts de modèles, espace, saut de ligne, accent grave, point) : motif et
version naïve sans expression régulière d'accord sur 4 000 textes.

## Mesure après le code

Carte (`carte.py --racine .`, test ajouté à l'index par `git add -N`) :
code 0, « Hors carte : aucun fichier » ; **`tests` 5 785 / 7 200 lignes,
80 %, état « alerte »** (alerte à 5 760). Ajout réel : +75 (test 85,
`outils.mjs` +7, `plafond-lignes` −11, `produits` −6) contre +40 prévus par
l'avis (test estimé à 45 lignes ; le contrôle de masse et les cas en font
85). Aucun plafond dépassé.

**Alerte du bloc `tests`** : Jean, 2026-12-28, questionnaire : « Garder,
alerte notée » (recommandé ; écartés : budget relevé à 7 600, contrôle de
masse retiré). Arbitrage des refactos en attente du bloc (skill architecte,
« Arbitrer ») : aucune inscrite au registre ; la carte relève un doublon
`tests/infobulles-navigateur.test.mjs:246` et
`tests/menu-navigateur.test.mjs:86` (6 fenêtres), au « Reste ».

## Revue

Avant le tour : commit `6bf61b7` (remplacements, test, brief
`prompts/0134-revue.md`) ; `npm run verifier` sur le même code : `VERT --
build 9 s, tests 84 s, check 29 s, total 122 s`, `ℹ tests 407`, `ℹ pass 407`.

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, 115 454 tokens au
harnais), complet, sur `6bf61b7` : **PASSE SOUS RÉSERVE**, « code juste ».
Vérifié par le relecteur : diff mot à mot des 61 fichiers, seuls des chemins
changent ; noms du CV et du fichier téléchargé disparus ; message d'échec
sans le nom ; `execFileSync` sans shell ; même entrée pour `check-attr` ;
`npm run verifier` : `VERT -- build 9 s, tests 119 s, check 21 s, total
150 s`, 407/407. Réserves :
1. `PASSATION.md:66` : `git -C "~\claude-config"` ne s'exécute plus (`~`
   entre guillemets n'est pas développé par PowerShell) ;
2. rien ne vérifie que la lecture lit les fichiers : cassures B3 (lecture
   `utf16le`), B4 (binaires sautés), B5 (un fichier sur deux) restent vertes ;
3. contrôle de masse : 1 texte sur 4 000 porte un chemin ; cassure B2
   (`.` retiré du regard arrière) verte ; « accord total » faux quand deux
   chemins se chevauchent ;
4. le nom écartait aussi l'accent grave, `'` et `"`, hors du tranché 3 ;
5. échappent (limites) : chemin coupé juste après `Users\` ou après le
   lecteur, `//c/Users/<nom>`, `\\wsl$\…\mnt\c\Users\<nom>`, forme encodée
   `%5C`, UTF-16, flux compressés (PDF, woff2 ; 39 flux du PDF décompressés
   par le relecteur : aucun chemin), fichier absent du disque sauté, contenu
   du disque et non de l'index.

**Après la réserve** :
1. `PASSATION.md:66` : `"$HOME\claude-config"` (chemin seul). Les mêmes
   commandes dans les fiches et briefs clos (`python "~\…\carte.py"`)
   restent : historiques, la fiche dit `~` = `$HOME`.
2. `fautesDuFichier(rel, octets)` sortie de la boucle ; un cas sur des
   octets (`89 00 ff` puis un chemin) ; la boucle compte lus et absents, qui
   doivent faire le nombre de fichiers suivis.
3. Contrôle de masse position par position (motif collé `y` contre la
   version naïve en chaque début), cinq morceaux de chemins entiers ajoutés :
   2 166 débuts de chemin sur 4 000 textes (seuil vérifié : au moins 1 000).
4. Le nom n'écarte plus que blanc, barres et `<`, `%`, `$`, `{` (tranché
   3) ; le cas permis « accent grave » retiré.

Cassures rejouées sur le test corrigé (une à la fois, fichier rétabli,
`ℹ pass 3` à la fin) : B1 (`\s` retiré du nom), B2, B3, B4, B5 : `ℹ fail 1`
chacune ; `$` retiré des modèles : `ℹ fail 2`.

Le code du test a changé après la réserve (réserves 2 à 4) : le tour 1
compte comme un NE PASSE PAS ; tour 2 ciblé dû.

**Tour 2** (agent neuf, rôle revue, `claude-opus-5-5`, 93 742 tokens au
harnais), ciblé sur `d1bbfb4` (diff des corrections, brief
`prompts/0134-revue-2.md`, `npm run verifier` de la session lu : `VERT --
build 6 s, tests 101 s, check 22 s, total 129 s`, 407/407) : **PASSE SOUS
RÉSERVE**, « code juste ». Réserves :
1. le compte `lus + absents` est toujours vrai : cassures N1 (un fichier
   suivi sur deux), N2 (lecture `utf16le` dans la boucle), N3 (binaires
   comptés comme absents) restent vertes ;
2. la version naïve emploie encore deux expressions régulières (`/\s/`,
   `/[\w.~/-]/`) ;
3. le saut de ligne final du test a disparu.

**Après la réserve** (tests seuls ; ni le motif ni `fautesDuFichier` ne
changent) : la boucle compte les binaires lus en octets (au moins un exigé)
et compare lus et absents à un second appel de `fichiersSuivis()` ; la
version naïve écrit les blancs de `\s` un à un et teste lettres, chiffres
et `_.~/-` sans expression régulière ; espace insécable et chiffre ajoutés
aux morceaux tirés ; saut de ligne final rétabli. Cassures rejouées, une à
la fois, fichier rétabli : N1, N2, N3, B2, et « espace insécable accepté
dans le nom » : `ℹ fail 1` chacune ; intact : `ℹ pass 3`. Pas de nouveau
tour (PASSE SOUS RÉSERVE, code inchangé).

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | PASSE SOUS RÉSERVE, compté NE PASSE PAS (motif et lecture changés après) | complet, sur `6bf61b7` | 2 (commande de `PASSATION.md`, motif hors du tranché) | 2 (lecture non testée, masse peu dense) | 0 |
| 2 | PASSE SOUS RÉSERVE | ciblé, sur `d1bbfb4` | 0 | 2 (boucle de lecture, version naïve) | 1 (la lecture, déjà relevée au tour 1) |

## Clôture

**Coût réel : 545** (milliers de tokens, convention de registre/0111) :

| rôle | estimé | réel |
|---|---|---|
| session | 250 | 258 (`get_usage` à la clôture : 257 821 tokens de contexte) |
| autre (regard neuf) | 60 | 78 (78 128 au harnais) |
| revue | 200, deux tours | 209 (115 454 + 93 742 au harnais), deux tours |
| autres | 0 | 0 |
| total | 510 | 545, écart ×1,07 |

**Cause de l'écart** : le regard neuf a lu plus que prévu (78 pour 60) ; la
session et la revue tiennent leur estimé. Mesure partielle : la fusion, la
CI de `main` et le journal, faits après ce relevé, n'y sont pas.

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03), 0131
(×0,46), 0133 (×0,81), 0134 (×1,07) : **×0,95**.

**Modèles** : `claude-opus-5-5` seul ; aucune remontée.

**Mise en commun** : un remplacement, dans les fichiers du chantier, aucune
copie restante : `fichiersSuivis()` (trois copies de la lecture `git
ls-files -z`), `git diff --stat 36218d4 c9aab52` : 4 fichiers, +12 −22.

**Plafonds** : carte (`carte.py --racine .`) après les corrections : code 0,
« Hors carte : aucun fichier » ; `tests` **5 808 / 7 200 lignes (80,7 %,
état « alerte »)**, ajout réel +98 (test 108 lignes) contre +40 prévus par
l'avis : le contrôle de masse, les cas et les réserves des deux tours.
Aucun plafond dépassé ; alerte gardée par décision de Jean (ci-dessus).

## Reste

- Bloc `tests` à 5 808 / 7 200 lignes (80,7 %, au-delà de l'alerte à
  5 760), gardé par Jean : le prochain chantier qui ajoute des tests arbitre
  (skill architecte, « Arbitrer ») ; piste relevée par la carte : le
  doublon `tests/infobulles-navigateur.test.mjs:246` et
  `tests/menu-navigateur.test.mjs:86` (6 fenêtres).
- Limites du test, écrites par la revue du tour 1 et laissées : chemin
  coupé juste après `Users\` ou après le lecteur ; `//c/Users/<nom>` ;
  `\\wsl$\…\mnt\c\Users\<nom>` ; forme encodée `%5C` ; texte en UTF-16 ;
  flux compressés (PDF, woff2) ; fichier suivi absent du disque sauté ;
  contenu du disque, pas celui de l'index (comme `plafond-lignes`).
- Commandes des fiches et briefs clos qui citent `"~\…"` entre guillemets
  (`python "~\.claude\skills\architecte\outils\carte.py"`) : historiques,
  non exécutables telles quelles en PowerShell ; `~` y vaut `$HOME`.
- L'historique git garde les anciens chemins (limite assumée, en tête).
