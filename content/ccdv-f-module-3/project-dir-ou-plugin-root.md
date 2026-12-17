---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install"
---

## Question

Une Skill de plugin appelle deux scripts : `scripts/lint.sh`, qui vit dans le dépôt du projet, et `validate.sh`, livré dans le plugin. Quelle variable pour chacun ?

## Réponse

**`$CLAUDE_PROJECT_DIR`** pour un script stocké dans le projet : `$CLAUDE_PROJECT_DIR/scripts/lint.sh`. **`${CLAUDE_PLUGIN_ROOT}`** pour un script bundlé dans le plugin : `${CLAUDE_PLUGIN_ROOT}/validate.sh`. Les deux résolvent le bon chemin quelle que soit la machine et quel que soit le répertoire de lancement de la session. La confusion à éviter : supposer que le projet et le plugin partagent la même racine.
