# 0134 — Chemins du profil hors du dépôt

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `en cours` | 510 | | `claude-opus-5-5` |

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
`/c/Users/` ; forme des dossiers de projet de l'agent, lecteur, deux tirets,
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
   1    1 fichier(s)  dossier de projet Claude (C--Users-)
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
