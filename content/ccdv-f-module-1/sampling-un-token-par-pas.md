---
tags: [theme:ccdv-f, theme:sampling, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Que fait le modèle à chaque pas de génération ?

## Réponse

Il calcule une **distribution de probabilités** sur le prochain token, puis il **en tire un seul**. Il ne mélange pas les probabilités. Le tokenizer sert dans les deux sens, le sampling seulement en sortie.
