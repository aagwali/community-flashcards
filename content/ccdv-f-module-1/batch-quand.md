---
tags: [theme:ccdv-f, theme:api, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Qu'est-ce que la Message Batches API, et à quel prix vient son gain de coût ?

## Réponse

Un pattern pour le **volume hors ligne**. On soumet un grand lot de requêtes en un appel, on reçoit un identifiant et on **interroge (poll)** jusqu'à la fin. Un lot peut prendre **jusqu'à 24 h**. En échange de cette latence, le **coût par token est réduit**.
