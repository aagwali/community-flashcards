---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

L'entrée tient dans la fenêtre, mais la génération atteint le plafond. Que renvoie l'API ?

## Réponse

Pas d'erreur : le modèle s'arrête et renvoie la sortie produite jusque-là, avec le stop reason `model_context_window_exceeded`.
