---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Deux serveurs MCP personnels : un outil de base de données locale dont tu te sers dans tous tes projets, et un serveur lié à un seul projet que tu n'es pas prêt à commiter. Quel scope pour chacun, et où vit sa configuration ?

## Réponse

L'outil de tous les projets : **user scope**, dans tes settings Claude personnels, disponible partout, invisible pour l'équipe. Le serveur d'un seul projet : **local scope**, dans `~/.claude.json` sous le chemin du projet, pour ce projet seulement. Aucun des deux n'est écrit dans le dépôt. Le **project scope** (`.mcp.json` commité) partage le serveur avec toute l'équipe ; l'**enterprise scope** est déployé par un administrateur. La confusion à éviter : « local » ne veut pas dire « transport stdio », c'est un scope.
