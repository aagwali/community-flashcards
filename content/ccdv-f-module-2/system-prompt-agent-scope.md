---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Le system prompt d'un agent dit « Tu es un assistant polyvalent » et cite un outil `send_invoice` qui n'est pas enregistré. Quel effet, et quelle correction ?

## Réponse

Un system prompt large produit un **routage d'outils large et moins fiable**. On le **délimite** : il nomme la tâche et les outils disponibles pour elle, il ne décrit **aucun outil que l'agent n'a pas**, et il n'omet pas un outil enregistré qui demande des consignes d'usage. Chaque outil cité doit figurer dans la liste d'enregistrement. La confusion à éviter : un prompt généraliste ne rend pas l'agent plus capable, il le rend moins prévisible.
