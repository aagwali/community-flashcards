---
tags: [theme:ccdv-f, theme:contexte, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Que contient la fenêtre de contexte d'une requête ?

## Réponse

Tout, en même temps : system prompt, conversation complète, documents injectés, résultats d'outils **et** la sortie du modèle. C'est un budget fixe de tokens par requête.
