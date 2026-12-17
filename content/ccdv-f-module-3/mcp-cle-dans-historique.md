---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server"
---

## Question

Une clé API écrite en clair dans `.mcp.json` a été commitée. Le lendemain, tu la remplaces par `${WAREHOUSE_MCP_TOKEN}` et tu commites la correction. Le problème est-il réglé ?

## Réponse

Non. Réécrire le fichier ne retire la clé que de la **version courante** : elle reste dans **l'historique du dépôt**, et dans chaque clone et chaque runner de CI qui l'a récupérée. Toute credential commitée en clair est **compromise** et doit être **rotée**. Dans l'incident du cours, la rotation a cassé deux services externes qui partageaient la clé. Le bon schéma dès le départ : la valeur dans une variable d'environnement, sa référence dans la configuration. La confusion à éviter : croire qu'un commit correctif efface une fuite.
