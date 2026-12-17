---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Le success criterion d'une fonctionnalité de résumé est « résumer le fil de discussion ». Pourquoi le design document le refuse-t-il, et que faut-il écrire à la place ?

## Réponse

Parce qu'il ne se **note** pas : aucun cas d'eval ne peut dire si un résumé l'a respecté. Il faut une sortie vérifiable, par exemple « un résumé de deux phrases qui liste chaque action item et son owner ». Le design document est écrit pour que quelqu'un puisse confronter le système construit à chaque décision. La confusion à éviter : prendre une intention pour un critère.
