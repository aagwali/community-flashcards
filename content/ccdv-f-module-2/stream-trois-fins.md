---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

`content_block_stop`, `message_delta`, `message_stop` : lequel dit que le message est entier ?

## Réponse

**`message_stop`**, et lui seul. `content_block_stop` ferme **un bloc** à un index donné ; d'autres blocs peuvent suivre. `message_delta` n'est pas un arrêt : il porte le `stop_reason` et l'usage final. La confusion à éviter : un bloc fermé, ou un `stop_reason` reçu, ne font pas un message complet.
