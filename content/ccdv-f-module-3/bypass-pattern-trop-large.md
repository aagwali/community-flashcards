---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Tu passes en `bypassPermissions` pour renommer des références à `/v1/legacy/` dans `/src/`. Le script de nettoyage lancé ensuite supprime aussi des fichiers de `/deploy/config/prod/`. Qu'est-ce qui a manqué, et qu'aurait changé `default` ?

## Réponse

Le pattern `/v1/legacy/` correspondait à plus de fichiers que prévu, et rien ne s'est interposé : le prompt qui aurait arrêté la suppression a disparu avec le bypass. En `default` (ou `acceptEdits`), **l'invocation du script** aurait demandé confirmation. Il fallait poser un **deny sur les répertoires sensibles avant de changer de mode**. La confusion à éviter : juger la tâche « routinière » parce que l'agent s'est bien comporté jusque-là.
