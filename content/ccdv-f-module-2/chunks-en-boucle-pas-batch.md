---
tags: [theme:ccdv-f, theme:batch, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Un job nocturne de classification bute sur les rate limits. Le développeur a découpé la liste en petits lots, et boucle sur chaque élément avec un appel à l'API. Pourquoi les rate limits continuent-elles de se déclencher ?

## Réponse

Parce que ce n'est **pas du batching** : c'est de la sérialisation avec des étapes en plus. Découper la liste ne change pas ce que voit l'API, **une requête synchrone par élément**, à la suite : le même nombre d'appels que sans découpage, donc les mêmes rate limits. La correction : le **Message Batches API**, un autre modèle de soumission, qui prend les requêtes en un seul appel de batch, renvoie un `batch_id` et les traite de façon asynchrone. La confusion à éviter : le Message Batches API n'est pas une taille de lot plus petite.
