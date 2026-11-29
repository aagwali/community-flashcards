---
tags: [theme:ccdv-f, theme:tokens, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Peut-on estimer un coût avec une règle fixe « N caractères par token » ?

## Réponse

Non. Le ratio dépend du **tokenizer du modèle**. Pour un même modèle, le découpage est fixe : un même texte donne toujours les mêmes tokens. Mais le tokenizer peut changer d'une **génération** de modèles à l'autre, et le même texte compte alors un autre nombre de tokens. On vérifie au moment de construire.
