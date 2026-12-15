---
tags: [theme:ccdv-f, theme:memoire, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un prototype envoie tout l'historique dans le tableau `messages` à chaque appel et fonctionne bien. L'équipe prévoit de « voir la mémoire plus tard ». Quel risque prend-elle ?

## Réponse

Ce chemin par défaut tient un moment, puis le coût en tokens croît à chaque tour, la latence monte quand la context window se remplit, et une longue session finit par atteindre la limite dure. Il faut alors refactorer : sortir l'état de la conversation, le mettre en stockage externe, n'injecter que ce dont chaque tour a besoin. Le refactor est mécanique, mais il arrive **sous pression de production**. Le memory scope se décide **à la conception**, où il est bon marché. La confusion à éviter : le refactor n'est pas difficile, c'est son moment qui coûte.
