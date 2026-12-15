---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Un job de CI lance Claude Code en `dontAsk` avec une allow rule sur `Bash(npm test:*)`. L'agent veut aussi lancer `git push`. Que se passe-t-il, et pourquoi ne pas utiliser ce mode en local pour avoir moins de prompts ?

## Réponse

`dontAsk` **auto-approuve seulement les outils d'une allow rule et les commandes en lecture seule, et refuse tout le reste**, sans file de confirmation : le `git push` est refusé, sans qu'on te le demande. Il est fait pour la CI et les scripts verrouillés. La confusion à éviter : le prendre pour un mode de confort, alors qu'il restreint au lieu d'alléger les prompts du travail interactif.
