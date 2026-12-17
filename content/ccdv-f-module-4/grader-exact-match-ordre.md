---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Une fonctionnalité doit renvoyer les trois capitales d'une région en tableau JSON. Un run renvoie les bonnes villes dans un autre ordre que la référence, et l'eval le note 0. Quel grader est en cause, et lequel convient ?

## Réponse

L'**exact match** : les caractères ne s'alignent pas, alors que la réponse est juste. Il faut un **code-graded check** qui parse le JSON et vérifie la présence de chaque ville. L'exact match ne convient qu'aux sorties à **une seule forme correcte** (un label, une valeur connue). La confusion à éviter : comparer une chaîne là où une règle suffit.
