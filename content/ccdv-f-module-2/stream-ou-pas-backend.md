---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Un job backend nocturne résume des documents ; personne ne regarde la sortie. Un collègue propose le streaming « pour aller plus vite ». Bon choix ?

## Réponse

Non. Le streaming réduit l'**attente perçue** par quelqu'un qui regarde ; il ajoute l'assemblage des blocs et la gestion des interruptions. Pour des réponses courtes ou un job sans personne qui attend, un **appel sans streaming** est plus simple et **supprime le risque d'état partiel**. La confusion à éviter : streamer ne rend pas la génération plus rapide.
