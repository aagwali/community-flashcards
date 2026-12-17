---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Après un changement de prompt, la moyenne de l'eval ne bouge pas. Peux-tu conclure que le changement est neutre ?

## Réponse

Non : une moyenne stable peut cacher un changement qui a **réparé trois cas et en a cassé trois autres**. Il faut lire le **résultat par cas**, qui montre tout de suite les régressions. La confusion à éviter : ne regarder que l'agrégat.
