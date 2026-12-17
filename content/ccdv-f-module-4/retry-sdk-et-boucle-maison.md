---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Tu entoures `client.messages.create` d'une boucle de retry maison sur les 429. En pic, le rate limit empire au lieu de se résorber. Pourquoi ?

## Réponse

Le **SDK Anthropic retente déjà** les échecs transitoires, avec des délais progressifs et un nombre de tentatives configurable. Deux boucles autour du même appel **multiplient** les tentatives contre le rate limit au lieu de les plafonner. Il faut décider **où vit le retry** : laisser le SDK gérer le transitoire et réserver son code aux **fallbacks applicatifs**, ou baisser les retries du SDK et posséder tout le chemin. La confusion à éviter : ajouter une couche de retry sans savoir ce que fait celle d'en dessous.
