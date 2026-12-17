---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Associe transport et scope : (1) un outil de requêtes SQLite que tu n'utilises que sur ta machine ; (2) un service de recherche de code hébergé par l'entreprise, pour toute l'équipe ; (3) un serveur de scraping expérimental, testé cette semaine sur un dépôt, pas prêt à partager ; (4) un serveur de scan de sécurité que l'IT doit déployer chez tous les développeurs.

## Réponse

(1) **stdio + Local**. (2) **HTTP + Project** (`.mcp.json` commité). (3) **stdio ou HTTP + Local**. (4) **HTTP + Enterprise** (managed settings, configuration verrouillée). Transport et scope sont deux décisions indépendantes, mais on choisit le transport d'après **l'endroit où tourne le serveur** avant de choisir le scope. La confusion à éviter : partir du scope, puis découvrir qu'un serveur stdio ne tourne que sur une machine.
