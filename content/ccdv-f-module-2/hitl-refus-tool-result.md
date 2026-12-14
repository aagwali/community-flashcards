---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Dans une boucle Messages API, on insère une approbation humaine avant `update_record`. L'humain refuse. Que doit renvoyer le code ?

## Réponse

Un **`tool_result`** pour ce `tool_use`, qui dit le refus (par exemple avec `is_error`), au lieu de sauter l'appel. Chaque bloc `tool_use` d'un tour assistant doit recevoir son `tool_result` avant le tour suivant. Sinon, la requête suivante est rejetée.

```python
if block.name == "update_record" and not human_approves(block.input):
    result = "Refusé par le relecteur : aucune modification appliquée."
else:
    result = execute_tool(block.name, block.input)
```

La confusion à éviter : un refus n'efface pas l'appel, il en devient le résultat.
