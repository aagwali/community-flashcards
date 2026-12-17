---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Une équipe veut que tous ses utilisateurs lancent la même revue de sécurité, avec une instruction travaillée qui donne de bien meilleurs résultats que ce qu'ils taperaient eux-mêmes. Quelle primitive MCP, et pourquoi pas un simple message de l'utilisateur ?

## Réponse

Un **prompt** MCP : un modèle d'instruction validé, exposé par le serveur et **invoqué par son nom** côté client. Il se justifie quand **la formulation compte** (l'instruction construite donne un résultat nettement meilleur) et qu'on veut **la même qualité dans tous les clients**. Maintenu en un seul endroit, il sert partout où le serveur est connecté. La confusion à éviter : en faire un réflexe ; pour la plupart des tâches, l'utilisateur peut déjà demander dans ses propres mots.
