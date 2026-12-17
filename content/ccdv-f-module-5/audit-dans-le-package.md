---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Ton accelerator a brillé en démo chez un client régulé, puis il bloque à la première security review. Qu'est-ce qui manquait au package ?

## Réponse

Ce que le reviewer demande, pour **chaque type d'asset** : les **données touchées**, l'**identité** sous laquelle l'asset agit, et le **log** de ce qu'il a fait. Le cours traite l'**audit log comme une partie du package**, livrée avec, pas ajoutée quand la review la réclame. La confusion à éviter : croire qu'un asset qui marche en démo est prêt pour un environnement régulé.
