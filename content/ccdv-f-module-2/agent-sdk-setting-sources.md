---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un agent construit avec l'Agent SDK ignore le `CLAUDE.md` et les skills du projet, alors que Claude Code CLI les charge. Pourquoi, et que faire ?

## Réponse

Le chargement des fonctions venues du système de fichiers (`CLAUDE.md`, skills) dépend de **`settingSources`**. On ne se fie pas au défaut : on le règle **explicitement**, par exemple `["user", "project", "local"]` pour reproduire Claude Code CLI, ou `[]` pour un agent isolé qui ne reçoit que ce qu'on lui passe par le code. La confusion à éviter : croire que le SDK se comporte d'office comme le CLI.
