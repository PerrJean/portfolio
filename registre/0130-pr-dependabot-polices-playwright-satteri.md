# 0130 — PR Dependabot #25, #26, #27 (police 6, playwright 1.66, Sätteri 0.5)

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `en cours` | 350 | | `claude-opus-5-5` |

**Origine** : le push de registre/0129 a fait ouvrir à Dependabot trois PR
sur `PerrJean/portfolio`, le 2026-12-28 :
- #25 : `@fontsource/atkinson-hyperlegible-next` 5.3.0 → 6.0.0 (majeure) ;
- #26 : `playwright` 1.65.1 → 1.66.1 ;
- #27 : `@astrojs/markdown-satteri` 0.4.10 → 0.5.1 (version 0.x : une
  mineure peut casser).

Demande transmise par la session maître le 2026-12-28 : Jean a décidé de
les traiter maintenant.

**À faire** : chaque montée à part, dans la branche, sans fusionner les PR
telles quelles ; `npm run verifier` vert et un commit après chacune ; fusion
dans `main`, CI « Publier sur GitHub Pages » verte sur le commit poussé ;
les trois PR fermées avec un renvoi au commit de fusion et à cette fiche,
et le motif pour une montée écartée.
- #25 : lire les notes de version ; construire le site avant et après,
  comparer le poids des polices servies et le rendu : le texte ne doit pas
  changer d'aspect.
- #26 : Chromium de la nouvelle version dans `PLAYWRIGHT_BROWSERS_PATH`
  (`C:\Users\Jean PERRIER\.local\share\ms-playwright`), jamais sous AppData ;
  le chemin de l'ancien Chromium noté ici, sans le supprimer (sa suppression
  se demande à Jean).
- #27 : lire les notes de version, vérifier le rendu Markdown du site.

**Coût estimé** : 350 (convention, registre/0111), somme des rôles :
- session : 250 (trois montées, deux notes de version, comparaison des
  polices et du rendu avant et après, Chromium, fusion, CI et fermeture des
  PR ; 0129 : 184 pour quatre montées sans comparaison de rendu) ;
- revue : 100, un tour (un sous-agent neuf sur le diff et cette fiche) ;
- spec, tests, code, corrections, essai, autre : 0, sans objet (aucune
  logique écrite : `verifier` et la CI jugent les montées).

Méthode : session seule (la session fait les montées ; s'y ajoute la
relecture du diff par un sous-agent neuf, comme registre/0129, tranché 3)

**Écart médian, méthode session seule** : 0129 seule, ×0,95.

**Branche** : `claude/chantier-0130-0131-544f89`, worktree
`.claude/worktrees/chantier-0110-registre-4f4bc8`, partie de `d527020`
(`origin/main`). Dépôt public ; aucune CI sur l'envoi d'une branche
(`M71-1` écartée, registre/0126) : le poste juge par `npm run verifier`,
puis `deploy.yml` sur `main`. Dernière CI de `main` : run 52330392910 sur
`d527020`, succès.

## Tranché

- Session maître, pour Jean, 2026-12-28 : traiter les trois PR maintenant,
  une montée à la fois ; un choix qui se pose sur la police se pose à Jean.
