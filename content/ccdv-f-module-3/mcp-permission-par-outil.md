---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Tu connectes le serveur GitHub. Tu veux que l'agent ouvre des issues sans demander, qu'il ne puisse jamais merger, et que les autres tools restent sous prompt. Quelles rules ?

## Réponse

Une rule nomme un tool MCP par **`mcp__server__tool`**. Un **allow sur `mcp__github__create_issue`** laisse ce seul tool tourner sans prompt, les autres tools du serveur continuent de demander. Un **deny sur le tool d'écriture** (le merge) le bloque, tandis que les tools en lecture restent disponibles. **Un deny sur un tool l'emporte sur un allow posé sur le serveur.** La confusion à éviter : croire que la permission se règle pour le serveur entier ; elle descend à le tool, pas plus bas.
