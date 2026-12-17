---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Ton LLM-as-judge donne environ 6/10 à presque toutes les sorties, bonnes ou mauvaises. Que changer dans son prompt ?

## Réponse

Lui demander, **avant le score**, des **strengths**, des **weaknesses** et un **reasoning** court, dans un JSON. Un judge qui ne rend que le score dérive vers un **nombre rassurant du milieu**, autour de six. Le raisonnement préalable ancre le score à des éléments précis de la sortie. La confusion à éviter : resserrer l'échelle de score au lieu de demander la justification.
