---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Deux tâches : extraire chaque nuit les montants de factures au format fixe, toujours dans les mêmes étapes ; répondre à des demandes de support dont le contenu et la forme varient sans prévenir. Workflow ou agent pour chacune ?

## Réponse

Les **factures** : un **workflow**, parce qu'on peut énumérer les étapes dans le code, que les entrées sont bornées et que chaque exécution suit la même séquence. Le **support** : un **agent**, parce qu'on connaît le but et les outils mais pas le chemin, et que les entrées varient. Un agent là où un workflow suffit ajoute de la complexité sans ajouter de capacité ; un workflow là où il faut un agent casse dès que l'entrée sort du chemin prévu. La confusion à éviter : choisir l'agent parce qu'il est plus puissant.
