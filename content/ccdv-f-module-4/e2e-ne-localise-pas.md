---
tags: [theme:ccdv-f, theme:tests, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Ton test end-to-end échoue sur un cas d'eval. Pourquoi ne suffit-il pas pour corriger, et qu'ajouter ?

## Réponse

L'**end-to-end** ne voit que le **résultat final** : il dit qu'une casse existe, pas à quelle étape. Il faut une **trace** du run, et des tests aux niveaux inférieurs pour isoler la défaillance. L'end-to-end est aussi le plus lent. La confusion à éviter : multiplier les tests end-to-end pour localiser une casse.
