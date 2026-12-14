---
tags: [theme:ccdv-f, theme:rag, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Les bons morceaux sont retrouvés, mais le modèle répond de mémoire. Où est la panne ?

## Réponse

Dans l'**assemblage** : les morceaux récupérés doivent atteindre le modèle **dans la structure que le prompt attend**, sinon il répond de sa mémoire plutôt que du texte retrouvé. Le chunking et la correspondance sont hors de cause une fois la récupération vérifiée. La confusion à éviter : récupérer un morceau ne garantit pas que le modèle s'en serve.
