# 0130 — Brief : revue (tour 1, complet)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs ; fichiers jetables sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\703369675999\scratchpad\revue-0130`).
Windows : PowerShell 7 ou Git Bash, `node` 24, `npm`, `uv` et `gh` dans le
PATH. Interdits : `git stash`, `checkout`, `reset`, `commit`, `push`,
`npm install` ou `npm ci` dans le worktree, `npx playwright install`, toute
modification d'un fichier suivi par git ou de `node_modules` ; `gh` en
lecture seule (`gh api` en GET sur des dépôts publics, sans `gh auth`).
`npm pack <paquet>@<version>` dans le dossier jetable est permis.

Tu es un relecteur neuf. Le chantier traite trois PR Dependabot : playwright
1.65.1 → 1.66.1 (#26) et `@astrojs/markdown-satteri` 0.4.10 → 0.5.1 (#27)
montés ; `@fontsource/atkinson-hyperlegible-next` 5.3.0 → 6.0.0 (#25)
écarté sur décision de Jean, avec une règle `ignore` de Dependabot. Tu juges
ce diff contre la fiche.

## À lire (deux sources, pas plus)

1. `registre/0130-pr-dependabot-polices-playwright-satteri.md`, en entier.
2. Le diff : `git diff d527020 db9e395 -- package.json package-lock.json .github/`.

## À faire

1. #25 : la fiche dit-elle vrai sur la 6.0.0 (plus aucun `.woff`, `src` et
   `unicode-range` du CSS, U+0102 retiré, glyphes et chasses des caractères
   du site identiques) ? Vérifie au moins le retrait des WOFF 1 et ce qu'en
   lit `ops/images/commun/police.mjs`. La décision d'écarter tient-elle ?
2. #26 : notes de version de 1.66.0 et 1.66.1 (`gh api
   repos/microsoft/playwright/releases`) ; une rupture qui touche
   `tests/*-navigateur.test.mjs` ? Le verrou porte-t-il bien
   `playwright` et `playwright-core` 1.66.1 ? Le récit de l'ancien Chromium
   supprimé par playwright est-il cohérent (fichiers `.links` sous
   `C:\Users\Jean PERRIER\.local\share\ms-playwright` et
   `%LOCALAPPDATA%\ms-playwright`, en lecture) ?
3. #27 : notes de version de 0.5.0 et 0.5.1 ; notre usage dans
   `astro.config.mjs` et `src/components/schemas/rehype-schemas.mjs`
   (`ctx.fileURL`, `ctx.data.astro.frontmatter`, plugin `raw`) est-il
   touché ? Le verrou n'a-t-il plus qu'une copie de
   `@astrojs/markdown-satteri` (`npm ls @astrojs/markdown-satteri`) ?
4. La règle `ignore` de `.github/dependabot.yml` : syntaxe valide, nom de
   paquet exact (avec `@` et `/`), écosystème npm, mineures et correctifs
   de la 5 toujours proposés.
5. Ce qui manque au diff au regard du tranché et de la fiche, ou qui en
   déborde.
6. Casse deux ou trois fois sur une copie dans le dossier jetable, jamais
   dans le worktree : par exemple la règle `ignore` mal écrite (nom sans
   guillemets, `update-types` en scalaire), relue par
   `uv run --quiet --no-project --with pyyaml python -c "…"` ; dis si
   l'erreur se voit.

## Rendu

**Première ligne** : `PASSE`, `PASSE SOUS RÉSERVE` (avec « code juste ») ou
`NE PASSE PAS`. Puis les problèmes (fichier, ligne, preuve par commande), les
cassures tentées et leur résultat, les remarques non bloquantes dites comme
telles. Chaque chiffre cité sort d'une commande, collée.
