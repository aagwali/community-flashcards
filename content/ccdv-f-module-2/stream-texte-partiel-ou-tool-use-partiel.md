---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Un stream coupé laisse deux traces : un texte partiel affiché à l'utilisateur, et un `tool_use` partiel. Laquelle est grave ?

## Réponse

Le **`tool_use` partiel écrit dans l'historique** : c'est un problème **structurel**, qui corrompt le tour suivant (les règles d'appariement rejettent la requête). Le texte partiel montré à l'utilisateur n'est qu'un **défaut cosmétique**. La confusion à éviter : ce qui se voit à l'écran n'est pas ce qui casse la conversation.
