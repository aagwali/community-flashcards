---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Ta première eval donne 3/10 de moyenne. Ton collègue conclut que la fonctionnalité n'est pas prête pour l'eval et qu'il faut d'abord améliorer le prompt. Que lui réponds-tu ?

## Réponse

Un premier score de **deux ou trois sur dix est normal** : le score n'est ni bon ni mauvais en soi. Ce qui compte, c'est qu'il **monte** quand on change le prompt, les tools ou le modèle. L'eval s'écrit **avant** la fonctionnalité, comme une baseline : elle définit le succès avant l'implémentation. La confusion à éviter : attendre un bon score pour commencer à mesurer.
