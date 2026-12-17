---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Une réponse 429 arrive avec un header `retry-after`. Ton code applique son exponential backoff habituel. Que changer ?

## Réponse

**Honorer `retry-after`** quand il est présent : c'est le service qui dit quand la capacité revient, plus précis qu'un délai calculé. L'**exponential backoff** (avec jitter et nombre de tentatives plafonné) n'est que le **fallback** quand le header est absent. Les noms de headers et les valeurs de limites dépendent de la version : à vérifier dans la documentation au moment de construire. La confusion à éviter : deviner un délai que la réponse donne déjà.
