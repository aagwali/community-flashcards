---
tags: [theme:ccdv-f, theme:caching, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Tu actives le prompt caching sur un préfixe réutilisé environ une fois par heure, avec le TTL par défaut. La facture augmente. Pourquoi ?

## Réponse

L'**écriture** en cache est **surfacturée** : **1,25x** le prix d'input de base pour le TTL de 5 minutes, **2x** pour celui d'une heure ; la **lecture** coûte **0,1x**. L'économie n'existe que si les **lectures dépassent les écritures**. Ici, le cache expire avant la requête suivante : on paie une écriture majorée à chaque fois, sans jamais lire. La confusion à éviter : croire qu'activer le cache ne peut que faire baisser la facture.
