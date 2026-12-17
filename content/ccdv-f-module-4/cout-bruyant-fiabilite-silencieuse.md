---
tags: [theme:ccdv-f, theme:fiabilite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Pourquoi fixer le reliability floor (plancher de fiabilité) avant d'optimiser le coût, et pas l'inverse ?

## Réponse

Parce que le **coût est plus bruyant** : une facture haute s'affiche chaque jour et pousse à réduire. Un problème de fiabilité apparaît en échecs occasionnels, faciles à prendre pour du bruit jusqu'à l'incident. Si l'on optimise le coût d'abord, la pression la plus forte gagne et on découvre le reliability floor **après l'avoir franchi**. Le plancher d'abord fait de la fiabilité la contrainte fixe, et du coût ce qu'on optimise en dessous. La confusion à éviter : croire qu'une facture plus élevée est plus difficile à défendre qu'un système qui ne marche pas.
