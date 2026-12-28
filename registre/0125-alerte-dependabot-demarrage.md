# 0125 — Les alertes Dependabot montrées au démarrage des sessions

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `defaut` | `outil` | `clos 2026-12-28` | — | — | `claude-opus-5-5` |

**Constat (2026-12-28)** : la surveillance des dépendances existe depuis
0027 et 0029 : alertes Dependabot, correctifs de sécurité automatiques,
mises à jour hebdomadaires. Mais l'information ne parvenait pas à Jean : 9
alertes et 9 PR Dependabot attendaient, dont trois PR depuis la création du
dépôt. **Besoin de Jean** : « je n'ai pas l'info de Dependabot pour agir ».

**Tranché par Jean** : au démarrage des sessions, plus l'e-mail de GitHub
qu'il active lui-même sur le compte PerrJean. Écartés : une tâche planifiée
hebdomadaire, `npm audit` bloquant en CI (il aurait bloqué chaque
publication alors que le site livré, statique, n'est pas exposé).

**Ce qui est en place** :
- `ops/alertes/dependabot.mjs`, déclaré en hook `SessionStart`
  (`startup|resume`) dans `.claude/settings.json`. Il lit le compte et le
  dépôt dans le remote `origin`, prend le jeton du compte dans le trousseau
  de gh (jamais sur le disque) et compte les alertes et les PR Dependabot
  ouvertes. S'il y en a, une ligne s'affiche pour Jean et l'agent la lui
  redit en proposant le tri. Sinon, ou hors ligne, il n'affiche rien et ne
  bloque jamais.
- `tests/dependabot.test.mjs` : lecture du remote et forme de la ligne.
- Au passage, avec l'accord de Jean : analyse de secrets et protection au
  push de GitHub activées sur le dépôt, qui est public.

**Preuve** : `node ops/alertes/dependabot.mjs` → « Dependabot,
PerrJean/portfolio : 9 alertes ouvertes (2 hautes, 7 modérées ; domutils,
css-what), 5 PR à trier », en 2,1 s ; même sortie lancée par Git Bash avec
`$CLAUDE_PROJECT_DIR` ; 5 tests verts.
