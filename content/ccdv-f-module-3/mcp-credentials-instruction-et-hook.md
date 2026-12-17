---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Tu veux empêcher l'agent d'écrire une valeur de credential en clair dans `.mcp.json`. Une consigne dans `CLAUDE.md` suffit-elle ?

## Réponse

Non, il faut **deux couches**. La consigne dans `CLAUDE.md` **communique l'intention** à chaque session, mais elle peut être suivie de façon inégale quand le fichier grossit ou que le contexte change. Un **hook `PreToolUse`** inspecte les écritures et éditions sur `.mcp.json`, repère les motifs qui ressemblent à une credential en clair et **sort en code 2 pour bloquer** : il **impose** la règle quoi que décide le modèle. La confusion à éviter : opposer les deux ; l'instruction explique, le hook garantit.
