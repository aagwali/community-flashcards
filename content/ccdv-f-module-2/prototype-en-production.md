---
tags: [theme:ccdv-f, theme:production, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Introduction
---

## Question

Ton intégration Claude passait tous ses tests en développement : prompt solide, appel d'outil qui marche, sessions courtes, entrées de test maîtrisées. Qu'est-ce que la production lui impose en plus ?

## Réponse

- des sessions plus longues ;
- des sorties d'outils plus volumineuses ;
- des streams interrompus ;
- des contraintes de coût et de latence plus serrées ;
- une mémoire entre les tours ;
- des actions parfois irréversibles.

Chacune appelle une décision d'implémentation à prendre avant le lancement : ces défaillances passent inaperçues en développement et coûtent cher à corriger ensuite. La confusion à éviter : un prototype qui passe ses tests n'est pas un système qui tient en production.
