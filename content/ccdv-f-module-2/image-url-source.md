---
tags: [theme:ccdv-f, theme:multimodal, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Une application envoie à Claude l'URL signée, valable cinq minutes, d'une image stockée derrière une authentification. Les requêtes échouent par intermittence. Pourquoi ?

## Réponse

Avec une source **URL**, aucune charge ne voyage avec la requête : **Claude va chercher l'image au moment de la requête**. L'URL doit donc être **stable, publique et joignable** à cet instant. On l'écarte pour tout ce qui est derrière une authentification, signé avec une expiration courte, ou dont on ne peut garantir l'accès quand la requête tourne. La confusion à éviter : une URL qui marche dans le navigateur du développeur n'est pas une URL que Claude peut joindre.
