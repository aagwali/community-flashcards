---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un agent de longue durée traite des données de santé (PHI) ; Managed Agents conviendrait parfaitement sur le plan opérationnel. Peut-on l'utiliser ?

## Réponse

Non. Les sessions Managed Agents sont **stateful et stockées côté serveur**, ce qui les rend inéligibles, à ce jour, à la **Zero Data Retention** et à un **HIPAA Business Associate Agreement**. On passe par l'**Agent SDK** ou une **boucle Messages API** sur une configuration couverte. La confusion à éviter : la commodité opérationnelle ne passe jamais avant la contrainte réglementaire, qui choisit le path en premier.
