---
tags: [theme:ccdv-f, theme:api, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Le client asynchrone sert-il à recevoir la réponse en morceaux au fil de la génération ?

## Réponse

Non, ce serait du **streaming**. Le client async règle un problème de **concurrence** : l'application n'est pas bloquée pendant l'attente et peut traiter d'autres requêtes. La requête revient quand même « en temps réel », au sens de immédiatement, et non après un délai comme en batch. Async et streaming sont deux axes indépendants.
