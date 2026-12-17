---
tags: [theme:ccdv-f, theme:contribution, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Moving an asset from private reuse into shared infrastructure a maintainer accepts'
---

## Question

Qu'est-ce qui fixe la barre d'acceptation d'une contribution, et quels sont les quatre éléments qui permettent au maintainer de la franchir ?

## Réponse

La barre est fixée par **ce que le maintainer doit vérifier**, pas par l'ingéniosité du code. Quatre éléments rendent la vérification possible : le code **fait une seule chose** (sinon le reviewer doit reconstruire l'intention), un **exemple le montre tourner** (pas de harness à construire), un **test prouve qu'il marche** (pas de raisonnement à refaire), une **courte note nomme les assumptions** (sinon le premier échec devient le problème du maintainer). C'est ce que demande le `CONTRIBUTING.md` d'un projet open source. La confusion à éviter : soigner l'élégance du code au lieu de sa vérifiabilité.
