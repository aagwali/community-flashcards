---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Tu lances `/init` sur un projet, il génère un `CLAUDE.md`, et tu le commites tel quel. Quand ce fichier est-il lu, et qu'aurait-il fallu faire avant de le commiter ?

## Réponse

Claude Code lit le `CLAUDE.md` à la racine **à chaque démarrage de session**, et son contenu est ajouté au prompt **avant ton premier message** : tout ce qu'il contient s'applique dès le premier prompt. Le fichier de `/init` est une base de départ **à valider** : on le resserre sur ce qui change le résultat (commandes de test, conventions du framework, chemins à ne pas toucher, choix de style qui diffèrent des défauts). La confusion à éviter : prendre le fichier généré pour une configuration finie.
