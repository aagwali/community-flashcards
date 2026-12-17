---
tags: [theme:ccdv-f, theme:erreurs, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Ton appel à l'API Anthropic peut renvoyer 429, 529, 500, 504, 400, 401 ou 403. Quelle question unique classe chacun, et dans quel camp tombe chaque code ?

## Réponse

« Attendre et renvoyer **exactement la même requête** a-t-il une chance de marcher ? » Si oui, **retriable** : **429** (rate limit), **529** (overloaded, charge côté Anthropic), **500, 502, 503, 504** (fautes transitoires du service). Sinon, **terminal** : **400** (bad request), **401** (auth), **403** (permissions), **404**. La cause d'un retriable est passagère ; celle d'un terminal est dans la requête, et le temps n'y change rien. La confusion à éviter : appliquer « 4xx terminal, 5xx retriable » sans exception ; le 429 est un 4xx retriable.
