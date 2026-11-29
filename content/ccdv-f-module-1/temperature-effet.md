---
tags: [theme:ccdv-f, theme:sampling, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Quel est l'effet d'une température basse, puis d'une température haute ?

## Réponse

Imagine un éventail de probabilités : la température en règle la largeur. Basse : l'éventail se resserre sur les tokens les plus probables, la sortie est plus répétable. Haute : il s'ouvre, la sortie est plus variée. Dans tous les cas, un seul token est tiré à chaque pas.
