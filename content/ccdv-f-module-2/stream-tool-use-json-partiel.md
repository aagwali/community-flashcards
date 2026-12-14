---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Pour gagner du temps, ton handler parse l'entrée d'un `tool_use` et lance l'outil dès les premiers `content_block_delta`. Que se passe-t-il ?

## Réponse

L'entrée arrive en **morceaux de JSON répartis sur plusieurs deltas**, invalides avant que **`content_block_stop`** ferme le bloc. Le parseur échoue sur du JSON mal formé, ou l'outil tourne avec la moitié de ses arguments. La règle : collecter les deltas, n'agir qu'après le `content_block_stop` du bloc. La confusion à éviter : afficher un fragment de texte au fil de l'eau est sans risque, agir sur un bloc partiel ne l'est pas.
