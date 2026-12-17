---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server"
---

## Question

Trois applications internes doivent toutes interroger le même data warehouse, et chacune a écrit son propre tool (schéma et code). Quel est le problème, et quand garder au contraire un tool câblé directement ?

## Réponse

Chaque application maintient sa propre intégration. Un **serveur MCP** sépare les définitions de tools des applications : on construit la capacité **une fois**, dans un process, et tout client MCP qui s'y connecte y a accès sans réimplémenter. On garde un **tool direct** pour une tâche ponctuelle, sur un seul projet, sans réutilisation entre sessions ou applications : c'est plus simple que maintenir un serveur. La confusion à éviter : croire que MCP sert dès qu'il y a un tool, alors qu'il sert dès qu'il y a **plusieurs clients**.
