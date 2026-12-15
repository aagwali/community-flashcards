---
tags: [theme:ccdv-f, theme:memoire, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un agent a été développé dans une seule longue session où le contexte n'a jamais débordé. En production, il tourne en sessions courtes, sur plusieurs jours, avec un état accumulé. Que fallait-il mesurer avant de choisir l'in-context ?

## Réponse

La **taille attendue de l'état par session** : **historique + system prompt + schémas d'outils**, comparée à la limite de contexte. Une longue session en développement et de nombreuses sessions courtes avec état accumulé en production sont **deux formes différentes**, et l'in-context memory les traite différemment. Il faut mesurer l'usage réel de tokens par session, pas seulement les premiers tours. La confusion à éviter : « ça marche en dev » ne dit rien sur la forme des sessions en production.
