---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Tu configures un `mcp_toolset` avec `defer_loading` et `enabled` dans une requête API. Rien ne s'applique. Que vérifier ?

## Réponse

Le **header bêta `mcp-client-2025-11-20`** : le MCP Connector l'exige, et sans lui la configuration `mcp_toolset` ne s'applique pas comme prévu. Pour restreindre les outils d'un serveur, cette allowlist suffit souvent, sans réécrire les schémas à la main. La confusion à éviter : une configuration ignorée n'est pas forcément mal écrite, la fonctionnalité est derrière un header.
