---
tags: [theme:ccdv-f, theme:rag, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Toutes les requêtes de ton application sont des lookups d'un seul fait dans un corpus stable. Un collègue veut ajouter un router de classification « pour être prêt ». Qu'en penses-tu ?

## Réponse

Inutile : le router ne se justifie que pour un **trafic mixte**. Quand toutes les requêtes ont la même forme, on **code en dur le chemin** qui convient, ici le fetch once. Le router ajoute un appel au modèle par requête sans rien choisir. La confusion à éviter : ajouter de l'orchestration avant d'avoir le trafic qui la justifie.
