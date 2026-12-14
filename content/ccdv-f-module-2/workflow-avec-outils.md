---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un collègue affirme : « Mon pipeline appelle Claude avec des outils à deux de ses étapes, c'est donc un agent. » A-t-il raison ?

## Réponse

Non. Un **workflow** peut appeler le modèle, avec des outils, à chacune de ses étapes. Ce qui fait l'**agent**, c'est **qui décide du chemin** : dans un workflow, les branches sont écrites dans le code ; dans un agent, le chemin émerge du raisonnement du modèle sur le contexte accumulé, dans une boucle qui tourne jusqu'au but. La confusion à éviter : la présence d'outils ne fait pas un agent.
