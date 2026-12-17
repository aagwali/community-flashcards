---
tags: [theme:ccdv-f, theme:batch, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Un job planifié chaque nuit classe des milliers de documents avec le même long system prompt. Personne n'attend le résultat. Quels leviers combiner ?

## Réponse

La **Message Batches API** (environ 50 % de réduction, à vérifier au moment de construire) **et** le **prompt caching** : ils se **cumulent**. Le batch baisse le coût de chaque requête, le cache baisse celui du préfixe répété dans chacune. Le streaming n'y sert à rien : il optimise une réponse qu'un utilisateur attend, le batch une facture que personne n'attend, et une requête est l'une ou l'autre. La confusion à éviter : choisir un seul levier quand deux s'appliquent au même job.
