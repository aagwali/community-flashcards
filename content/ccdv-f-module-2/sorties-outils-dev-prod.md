---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

En développement, vingt reçus à 800 tokens par résultat d'outil tiennent dans le budget de 40 000 ; en production, la session échoue au tour 8. Qu'est-ce qui a changé, et que mesure-t-on avant de livrer ?

## Réponse

La context window n'a pas changé : c'est **ce que chaque tour dépense**. En production, un résultat d'outil approche 3 200 tokens, et le plafond est atteint au tour 8. On **mesure le coût d'un résultat d'outil sur la plus grosse entrée de la donnée réelle** avant de livrer. Le 40 000 est un **budget fixé par l'équipe**, pas la limite du modèle. La confusion à éviter : les fixtures de test sont presque toujours plus courtes que la production.
