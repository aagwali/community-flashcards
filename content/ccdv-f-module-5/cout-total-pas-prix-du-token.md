---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Comparing platforms on latency, compliance, and cost so the choice survives review'
---

## Question

Une plateforme affiche un prix par token plus bas que les autres. Ton équipe la retient pour le coût. Qu'est-ce qui peut rendre ce choix plus cher ?

## Réponse

Les prix par token sont **globalement alignés** entre plateformes ; le **coût total** se joue ailleurs : l'**egress** (les frais de sortie des données), les **platform fees** et l'**effort d'intégration**. Un token moins cher peut coûter plus au total une fois le transfert de données et l'intégration comptés. On instrumente le **coût total par appel** pour chaque plateforme, et on confirme les pages de prix au moment du scoping. La confusion à éviter : comparer le prix du token au lieu du coût de la charge réelle.
