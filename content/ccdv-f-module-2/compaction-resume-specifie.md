---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un agent compacté avec le prompt « résume la conversation » oublie quels fichiers il a déjà modifiés et refait une erreur déjà résolue. Pourquoi, et comment corriger ?

## Réponse

Le **prompt du résumeur décide de ce que l'agent saura ensuite**. On le précise : conserver **tous les chemins de fichiers modifiés, toutes les décisions prises, et chaque erreur rencontrée avec sa résolution**. La perte d'état critique par un résumeur sous-spécifié est l'une des sources les plus courantes d'échecs d'agents sur plusieurs sessions. La confusion à éviter : ce n'est pas un cas rare, ni un défaut du modèle.
