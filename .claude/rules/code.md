---
# Modèle vibe-coding 4.8 (registre/0126)
paths:
  - "**/*.{mjs,js,cjs,ts,astro,css,html,py,sh}"
  - "**/ops/hooks/**"
---
# Les règles de code

- Module **500 lignes**, 800 en limite dure.
- Fonction : au-delà de **80 lignes**, scinde ou justifie.
- Une règle vérifiable devient un **test**, une règle de processus un **hook**.

## Comment on lance

```bash
dev.cmd                       # serveur de dev Astro, port 4321
npm run build                 # le site dans dist/
npm run verifier              # build jetable, tous les tests, astro check (npm test : site déjà construit)
sh ops/hooks/install.sh       # (re)poser le hook de pre-commit
```
