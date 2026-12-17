---
tags: [theme:ccdv-f, theme:requirements, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — From business requirements to functional and infrastructure requirements'
---

## Question

Le client veut « aider les agents du support à répondre plus vite ». Ton équipe l'inscrit tel quel comme functional requirement. Qu'est-ce qui ne va pas ?

## Réponse

C'est un **business problem**, pas encore une exigence. Un **functional requirement** nomme ce que le système doit faire, avec assez de détail pour être **vérifié** : « classer chaque ticket dans une des quatre files ; rédiger une réponse qui cite la policy concernée ; ne jamais envoyer sans approbation humaine ». Un objectif vague ne se conçoit ni ne se vérifie ; une exigence précise devient une ligne d'eval et un critère de review. La confusion à éviter : prendre l'objectif du client pour la spécification.
