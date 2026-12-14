---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Une équipe met un sous-agent à chaque étape d'un workflow court, parce que « bien organisés, ils ne coûtent presque rien ». Pourquoi est-ce une mauvaise idée ?

## Réponse

Les handoffs ajoutent un **surcoût d'implémentation**, comme le pruning et la compaction, et la **visibilité** sur le raisonnement est perdue. On ne les applique que là où le **coût de contexte est une vraie contrainte** : un prompt court ou un pipeline qui n'approche jamais de la limite n'en a pas besoin. On **mesure d'abord l'usage réel de tokens** et on conçoit les handoffs à l'architecture, pas en rustine. La confusion à éviter : bien organisé ne veut pas dire gratuit.
