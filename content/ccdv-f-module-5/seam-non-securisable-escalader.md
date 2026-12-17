---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Un seam de ton application ne peut pas être sécurisé : le système client n'offre aucun scope plus fin qu'un accès administrateur. La deadline approche. Que fais-tu ?

## Réponse

**Tu ne livres pas en le contournant** : tu **escalades à un human owner**. Un seam non sécurisable n'est pas un compromis technique à absorber dans le code, c'est une décision qui dépasse le développeur. Cartographier les seams, poser les contrôles et logger les franchissements ajoute du travail à chaque intégration ; c'est le prix d'une application déployable sous review. La confusion à éviter : livrer « en attendant » un seam qu'on sait ouvert.
