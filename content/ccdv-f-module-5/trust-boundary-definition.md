---
tags: [theme:ccdv-f, theme:securite, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Dans une application multi-composants, qu'est-ce qu'une trust boundary ?

## Réponse

Le point où des **données ou des instructions passent d'un deployment environment à un autre** : chaque **seam** (jonction) entre deux composants. C'est exactement là que s'appliquent les contrôles d'**injection** et d'**accès** du module sécurité : le composant qui reçoit traite le contenu entrant comme une **donnée**, pas comme une instruction, et chaque composant n'a que le **least privilege** de son rôle. La confusion à éviter : chercher la boundary autour de chaque composant, alors qu'elle est entre eux.
