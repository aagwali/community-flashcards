---
tags: [theme:ccdv-f, theme:streaming, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Dans quel ordre arrivent les événements d'une réponse streamée, et que porte chacun ?

## Réponse

1. `message_start` : l'enveloppe du message, contenu vide, usage initial.
2. `content_block_start` : un bloc s'ouvre, avec son type et son index (un `tool_use` avec nom et id, sans entrée).
3. `content_block_delta` : un fragment du bloc (texte, JSON d'entrée d'outil, thinking).
4. `content_block_stop` : le bloc est complet.
5. `message_delta` : `stop_reason` et usage final.
6. `message_stop` : le stream est terminé.

Les étapes 2 à 4 se répètent pour chaque bloc.
