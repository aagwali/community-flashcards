---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Tu hésites entre trois cas notés à la main avec soin et vingt cas notés automatiquement, avec un peu de bruit. Lequel attrape le plus de régressions ?

## Réponse

Les **vingt cas** : la **coverage** compte plus que la perfection de la rubric. Vingt cas qui incluent des entrées irrégulières et des cas limites attrapent une casse que trois cas choisis n'exercent jamais. Pour en avoir plus, Claude peut **générer des cas** à partir d'un petit set labellisé, qu'on contrôle ensuite par sondage. La confusion à éviter : polir un petit set au lieu d'élargir la coverage.
