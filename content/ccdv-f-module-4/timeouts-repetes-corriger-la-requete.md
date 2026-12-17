---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Une requête coûteuse part en timeout, réussit au retry, puis repart en timeout jour après jour. Faut-il augmenter le nombre de retries ?

## Réponse

Non : un timeout isolé est généralement **retriable** (le travail a pris plus de temps que le client n'en accordait), mais des **timeouts répétés sur des requêtes coûteuses** signalent qu'il faut **corriger la requête elle-même**, pas la retenter. La confusion à éviter : traiter par des retries un symptôme qui vient de la taille ou de la forme de la requête.
