---
tags: [theme:ccdv-f, theme:memoire, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

À la quatrième session, un agent d'escalade support renvoie des analyses incomplètes. On soupçonne d'abord un mauvais choix d'outils. Qu'est-ce qui était en cause, et quelle correction ?

## Réponse

L'**architecture mémoire** : l'historique injecté in-context dépassait 40 000 tokens, plus de 45 000 avec le system prompt et les schémas d'outils, avant le premier tour productif. Les tool calls ont épuisé le reste du budget avant la fin de l'analyse. La correction : passer en **external storage**, persister l'historique en base et **n'injecter que le sous-ensemble utile** au début de la session. La confusion à éviter : un résultat incomplet ressemble à un échec de tool selection alors que c'est le contexte qui manque.
