---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un outil de recherche renvoie un résultat vide, et la logique de retry relance le même appel trois fois sans succès. Quel point de human-in-the-loop manque ?

## Réponse

Le contrôle **sur une sortie inattendue** : un flag d'erreur, un résultat vide ou une valeur hors des bornes attendues déclenchent une revue humaine. Il attrape les modes de panne que **le retry seul ne résout pas**. La confusion à éviter : réessayer n'est pas vérifier.
