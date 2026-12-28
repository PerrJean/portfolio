# 0123 — Les deux skills de relecture mises à l'abri

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `arbitrage` | `outil` | `clos 2026-12-28` | — | — | `claude-opus-5-5` |

**Constat (2026-12-28)** : aucune skill n'était dans le dépôt. Les skills du
guide (`chantier`, `passation`…) viennent de vibe-coding par des jonctions,
donc versionnées. Mais `ligne-editoriale` et `relecture-non-initie`, que
`CLAUDE.md` impose à tout relevé des lourdeurs et que citent une vingtaine
de briefs de `prompts/`, n'existaient que dans `~\.claude\skills` du poste :
ni git, ni `claude-config` (`sauvegarder.ps1` ne copiait pas les skills).

**Tranché par Jean (« Partage proposé »)** :
- `relecture-non-initie`, tirée des corrections de Jean sur le portfolio,
  devient une skill du projet : `.claude/skills/relecture-non-initie/`,
  versionnée et passée au hook. La copie globale est retirée, pour qu'il
  n'y en ait qu'une.
- `ligne-editoriale`, la voix de Jean pour tous ses textes, reste globale
  et entre dans la sauvegarde `claude-config` (privée), recopiée par
  `sauvegarder.ps1`. Pas dans vibe-coding, qui est public.

**Conséquence** : `relecture-non-initie` n'est chargeable que depuis ce
projet (et ses worktrees, qui ont leur copie). Une modification se fait ici
et se committe comme le reste.
