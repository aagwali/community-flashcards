---
tags: [theme:ccdv-f, theme:observabilite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

La facture mensuelle de ton système Claude a doublé. Tu n'as que le total. Qu'aurait-il fallu instrumenter, et quand ?

## Réponse

**Trois métriques par appel**, dès le départ : **token usage** (input et output, que l'API renvoie déjà dans `usage`), **latency** et **error rate**. Un wrapper fin autour de l'appel suffit. Avec le total seul, on ne peut demander que « pourquoi la facture est haute ? » ; par appel, on voit quelle étape, sur quel type de requête, est responsable. Souvent, une étape fait **90 % de la dépense**, et c'est là que va chaque effort d'optimisation. La confusion à éviter : remettre l'observabilité à plus tard ; la facture arrive alors avant l'explication.
