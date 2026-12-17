---
tags: [theme:ccdv-f, theme:rag, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Ton assistant reçoit à la fois des lookups d'un seul fait et des questions en plusieurs parties. Tout passe par une agentic search sur plusieurs rounds, et coût et latence explosent. Que mettre en place ?

## Réponse

Un **router** : un petit appel de **classification**, peu coûteux, qui lit la requête et choisit le chemin. Les lookups vont au **fetch once** (une passe de retrieval statique), les questions multi-étapes à la **search across rounds**. Tout envoyer en search itérative gonfle le coût sur des questions qu'une seule passe aurait réglées ; tout envoyer en index statique donne des réponses superficielles aux questions qui demandaient plusieurs passes. La confusion à éviter : choisir une seule stratégie pour un trafic mixte.
