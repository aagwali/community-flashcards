---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Tu veux que tous ceux qui clonent le dépôt héritent des allow rules sur `npm run` et d'un deny sur `secrets/`, et garder pour toi seul une préférence de mode qui ne doit pas être commitée. Dans quels fichiers mets-tu chaque chose ?

## Réponse

Les conventions d'équipe vont dans le **project level** `.claude/settings.json`, commité. Ta préférence personnelle va dans le **local project level** `.claude/settings.local.json`, git-ignoré automatiquement. Le **user level** (`~/.claude/settings.json`) suit l'utilisateur sur tous ses projets. La confusion à éviter : mettre une préférence personnelle dans le fichier commité, qui l'impose alors à toute l'équipe.
