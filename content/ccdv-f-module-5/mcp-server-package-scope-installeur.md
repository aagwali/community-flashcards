---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Tu packages un MCP server pour d'autres équipes. Chaque équipe qui l'installe doit modifier le code pour pointer vers ses propres dossiers et restreindre ce que les tools peuvent toucher. Qu'est-ce qui manque au package ?

## Réponse

Un **MCP Server Package** s'installe **sans modifier le code** : chaque tool input est documenté, et c'est **l'équipe qui installe** qui fixe le **scope**. On paramètre donc les scopes, les per-customer paths et les credentials **by reference**, et on documente les scope boundaries et les failure modes déjà gérés. La confusion à éviter : livrer un scope figé par l'auteur alors que c'est l'environnement d'installation qui le décide.
