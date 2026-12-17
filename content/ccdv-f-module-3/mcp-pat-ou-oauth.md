---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server"
---

## Question

Tu connectes deux serveurs MCP distants : GitHub et Linear. L'un te fait générer un token, l'autre ouvre une page de connexion dans le navigateur. Pourquoi cette différence, et comment fournir le token GitHub ?

## Réponse

Les deux sont des serveurs HTTP distants, avec la même logique de transport et de scope ; seule **l'authentification** diffère. **GitHub** utilise un **Personal Access Token**, une credential de service qu'on génère et stocke : on la passe en **Bearer** dans le header, **par une variable d'environnement référencée dans la configuration**, jamais en clair dans `.mcp.json`. **Linear** utilise **OAuth** : redirection vers la connexion, approbation, token émis et stocké automatiquement. OAuth convient quand l'autorisation du service dépend de l'identité de l'utilisateur. La confusion à éviter : croire que le transport décide de l'authentification.
