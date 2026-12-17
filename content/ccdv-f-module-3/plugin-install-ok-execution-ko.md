---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install'
---

## Question

Un plugin de déploiement s'installe sans erreur chez toute l'équipe, mais sa Skill échoue chez tous sauf chez son auteur. Le `SKILL.md` appelle `/Users/alexmorgan/projects/deploy-utils/validate.sh`. Quelle est la cause, et quelle correction ?

## Réponse

**Installer et exécuter sont deux choses** : l'install copie les fichiers, l'exécution résout les chemins sur la machine qui tourne. Le chemin absolu vers le home de l'auteur n'existe que chez lui. Correction : référencer le script depuis la racine du projet avec **`$CLAUDE_PROJECT_DIR`**, ou depuis le plugin avec **`${CLAUDE_PLUGIN_ROOT}`** s'il est bundlé. Ni un autre chemin absolu (lecteur réseau), ni `~/…` : ils supposent encore une machine. La confusion à éviter : prendre une install réussie pour la preuve que le plugin marche.
