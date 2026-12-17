---
tags: [theme:ccdv-f, theme:observabilite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Une étape de ton flux est trop chère ou trop lente. Quels sont les leviers à examiner avant de régler quoi que ce soit ?

## Réponse

- **Model selection** : un modèle plus petit et plus rapide pour le travail simple, le plus capable seulement là où il le faut.
- **Prompt and context size** : chaque token du prompt coûte ; retirer le contexte et les sorties de tools inutiles.
- **Number of tool calls** : chaque appel ajoute coût et latence.
- **Streamed versus batched output**, et **prompt caching** pour le contexte répété.

On **identifie le levier** sur les métriques par appel avant de l'ajuster. La confusion à éviter : optimiser à l'aveugle l'étape qu'on croit lente, qui est rarement celle qui l'est.
