---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Une équipe enregistre « au cas où » tous les outils qui pourraient servir à son agent. Que risque-t-elle, et quelle règle suivre ?

## Réponse

L'**over-tooling**, le problème le plus courant en production : la qualité de sélection des outils baisse à mesure que la surface grandit, surtout si les descriptions se recouvrent. On part du **jeu minimal** nécessaire à la tâche et on n'ajoute un outil que quand un **manque de capacité précis est confirmé**. À l'inverse, l'**under-tooling** force l'agent à inventer un chemin ou à rendre un résultat incomplet. La confusion à éviter : plus d'outils ne veut pas dire plus de capacité.
