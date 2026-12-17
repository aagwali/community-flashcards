---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Une Claude Code task récupère une page du site client, et son contenu est collé tel quel dans le prompt de l'appel suivant. « C'est juste le contenu de la page du client. » Où est le problème ?

## Réponse

Le contenu récupéré est **untrusted dès qu'il quitte la Claude Code task**. Collé dans le prompt sans contrôle, il franchit le seam **comme des instructions** : s'il en contient, le composant suivant les exécute. Le contrôle à poser au seam : **traiter le contenu fetché comme une donnée**, jamais comme une instruction, et borner ce que le composant suivant peut faire par le **least privilege**, puisque la séparation dans le prompt reste une défense probabiliste. La confusion à éviter : faire confiance à un contenu parce qu'il vient d'un composant à soi, alors que son origine est extérieure.
