---
tags: [theme:ccdv-f, theme:lifecycle, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Placing the work in the systems lifecycle'
---

## Question

Sous deadline, une équipe veut commencer le build chez une banque régulée avant d'avoir confirmé que la plateforme respecte la residency requirement. Pourquoi le cours refuse-t-il ?

## Réponse

Parce qu'entre deux phases il y a une **gate** : une **décision** de passer à la phase suivante, avec un artefact défini. C'est là qu'un engagement régulé **garde le contrôle**. On ne passe pas de Design à Build tant que la plateforme ne satisfait pas la residency ; on ne passe pas de Deploy à la production complète tant que la version n'a pas passé l'eval contre la pinned baseline. Une expérience ponctuelle peut fusionner des phases ; un déploiement régulé, **non**. La confusion à éviter : voir les gates comme un ordre conseillé, alors que ce sont des points de décision qu'on refuse de sauter.
