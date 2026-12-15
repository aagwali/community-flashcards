---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Tu veux moins de prompts sur une longue tâche, et tu hésites entre `bypassPermissions` et `auto`. Qu'est-ce que le bypass retire en plus des prompts de confirmation, et que choisir ?

## Réponse

`bypassPermissions` retire les prompts de confirmation et les contrôles de sécurité, **y compris le protected-path guard** que les autres modes gardent : même l'état du dépôt et la configuration de Claude perdent leur prompt automatique. Pour réduire les prompts sans perdre le filet, le cours recommande un mode **classifier-gated** comme `auto`. Si on bascule quand même, poser avant des deny rules sur les répertoires sensibles.
