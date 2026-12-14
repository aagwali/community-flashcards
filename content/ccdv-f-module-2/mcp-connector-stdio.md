---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Tu veux brancher un serveur MCP local, en stdio, via le MCP Connector de l'API Claude. Est-ce possible ?

## Réponse

Non. Le **MCP Connector ne prend que des serveurs distants**, exposés en HTTP. Un serveur stdio demande de **gérer soi-même la connexion du client MCP** avec le SDK, ou un client comme Claude Desktop ou Claude Code. La confusion à éviter : « MCP » ne veut pas dire que tout serveur se branche partout ; le transport décide du client possible.
