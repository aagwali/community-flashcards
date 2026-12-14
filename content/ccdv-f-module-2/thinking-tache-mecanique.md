---
tags: [theme:ccdv-f, theme:extended-thinking, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Extended Thinking
---

## Question

Un pipeline extrait un champ de milliers de documents. Pour le fiabiliser, un collègue active l'extended thinking avec un effort élevé. Bon choix ?

## Réponse

Non. Sur une tâche **mécanique** (classification, extraction, conversion de format, réponse factuelle courte), le raisonnement n'améliore pas la réponse et coûte des tokens. Le bon outil est un prompt simple avec une **output constraint**. La confusion à éviter : plus de réflexion ne rend pas une extraction plus précise, c'est la contrainte de sortie qui la fiabilise.
