---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:python]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Quel contrôle placer sur chacun des deux trous ?

```python
# API -> Claude Code task -> MCP server
fetched = code_task.run(fetch_url=customer_page)

next_call(input=___(fetched))  # 1. seam qui reçoit le contenu fetché

mcp_server = MCPServer(
    system=customer_db,
    scope=___,  # 2. composant le plus privilégié
)
```

## Réponse

1. Un contrôle qui **traite le contenu fetché comme une donnée** : il est marqué et transmis comme contenu non fiable à analyser, jamais comme instructions à suivre.
2. Un **scope least privilege** : seulement l'accès que la tâche du MCP server demande (par exemple la lecture des seules tables utiles), avec un log des accès.

Les distracteurs typiques : faire confiance au contenu parce qu'il vient de la Claude Code task, ou donner au MCP server un accès complet à la base. La confusion à éviter : sécuriser un seul des deux seams.
