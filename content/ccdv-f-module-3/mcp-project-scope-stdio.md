---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Tu commites dans `.mcp.json` un serveur stdio lancé par `npx`. Un coéquipier clone le dépôt, et le serveur ne démarre pas chez lui. Pourquoi, et que partage-t-on vraiment ?

## Réponse

En project scope, le serveur **tourne sur la machine de chaque coéquipier**. Pour un serveur stdio, la configuration commitée contient **la commande de lancement**, et chaque clone lance **son propre sous-processus** : il faut le runtime en local (ici Node pour `npx`). On partage la configuration, pas une instance du serveur. Pour qu'une équipe se connecte au **même** service, il faut un serveur HTTP hébergé. La confusion à éviter : croire qu'un `.mcp.json` commité rend un serveur stdio partagé.
