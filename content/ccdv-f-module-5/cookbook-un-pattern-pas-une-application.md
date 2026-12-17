---
tags: [theme:ccdv-f, theme:contribution, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Moving an asset from private reuse into shared infrastructure a maintainer accepts'
---

## Question

Un développeur veut partager au Claude Cookbook toute l'application de service client construite en mission : UI, deployment scripts et agent. Pourquoi la contribution va-t-elle stagner, et que faut-il envoyer ?

## Réponse

Le **Cookbook** est un dépôt d'**implémentations de référence ciblées** : un ou quelques patterns, démontrés clairement, qui marchent de bout en bout. Ses reviewers relisent un pattern, pas une application entière : une soumission de cette taille ne correspond pas à ce qu'ils cherchent et stagne. Il faut **extraire le pattern réutilisable** (par exemple la gestion de la conversation), le débarrasser des spécificités client et l'envoyer comme exemple ciblé. La confusion à éviter : croire qu'une contribution plus complète a plus de valeur pour le maintainer.
