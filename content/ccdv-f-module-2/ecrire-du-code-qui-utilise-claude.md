---
tags: [theme:ccdv-f, theme:production, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Introduction
---

## Question

Un développeur obtient d'excellents résultats avec Claude dans le chat et en conclut qu'il sait intégrer Claude dans une application. Qu'est-ce qui lui manque ?

## Réponse

**Écrire du code qui utilise Claude n'est pas utiliser Claude pour écrire du code.** L'intégration demande des décisions d'ingénierie que le chat ne pose jamais : tool schemas, traitement fiable des sorties, streaming, gestion du contexte et de la mémoire, boucles d'agent, déploiement. La confusion à éviter : savoir formuler un prompt en chat ne dit rien de ces décisions.
