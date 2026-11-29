---
tags: [theme:ccdv-f, theme:api, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Quelle différence entre appeler Claude avec un SDK officiel et appeler directement l'API REST ?

## Réponse

Aucune sur le fond : le SDK (Python, TypeScript…) est une **fine couche de confort** au-dessus de la **même API REST**, qui atteint le même modèle. Il gère l'authentification, la construction des requêtes, les retries et le parsing des réponses. On écrit moins de code, mais on ne gagne ni capacité ni modèle.
