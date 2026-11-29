---
tags: [theme:ccdv-f, theme:structured-outputs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Tu as activé les structured outputs. Peux-tu parser chaque réponse sans rien vérifier ?

## Réponse

Non. Deux cas renvoient une sortie hors schéma : un **refus** (`stop_reason` `refusal`) et une **troncature** quand la réponse atteint la limite (`stop_reason` `max_tokens`), coupée au milieu de la structure. Le code vérifie `stop_reason` avant de parser. La confusion à éviter : un schéma garanti n'est pas une réponse garantie.
