---
tags: [theme:ccdv-f, theme:streaming, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Dans une boucle d'agent streamée, comment ton code décide-t-il d'exécuter les outils assemblés ?

## Réponse

En lisant le **`stop_reason`** porté par **`message_delta`**, une fois `message_stop` reçu. `tool_use` : les appels assemblés sont prêts à exécuter. Toute autre valeur : on est sur un autre chemin que celui des outils. La confusion à éviter : la présence d'un bloc `tool_use` dans ce qu'on a reçu ne suffit pas à décider.
