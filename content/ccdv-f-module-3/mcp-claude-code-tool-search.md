---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Tu as appris qu'un serveur MCP charge ses définitions de tools dans le contexte même quand elles ne servent pas. Pourtant, dans Claude Code, connecter dix serveurs ne remplit pas la fenêtre. Contradiction ?

## Réponse

Non, cela dépend du client. **Claude Code diffère les définitions par défaut** : une étape de **recherche** découvre et charge seulement les tools qu'une tâche demande, et seuls ceux-là entrent dans le contexte. Un mode opt-in charge tout d'emblée quand les définitions tiennent dans **environ 10 %** de la fenêtre. Sur l'API, c'est `defer_loading` du MCP Connector qui joue ce rôle. Dans tous les cas, chaque serveur connecté grossit le pool que le modèle doit prendre en compte : on ne connecte que ceux dont on a besoin. La confusion à éviter : « différé » ne veut pas dire « gratuit ».
