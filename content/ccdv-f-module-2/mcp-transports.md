---
tags: [theme:ccdv-f, theme:mcp, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Quels sont les deux transports MCP, et lequel pour quel serveur ?

## Réponse

- **stdio**, pour un serveur **local** : l'application lance le serveur en sous-processus et lui parle par l'entrée et la sortie standard.
- **Streamable HTTP**, pour un serveur **distant** : POST du client vers le serveur, et un flux SSE optionnel, ouvert en GET, pour les messages à l'initiative du serveur.

L'ancien transport SSE seul est déprécié. Une fois connecté, le code traite les deux de la même façon.
