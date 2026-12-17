---
tags: [theme:ccdv-f, theme:contribution, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Moving an asset from private reuse into shared infrastructure a maintainer accepts'
---

## Question

Tu proposes un correctif d'une ligne à un exemple existant du Cookbook. La ligne vient du code que tu as écrit pendant une mission client. Le correctif est trivial : que manque-t-il avant toute revue technique ?

## Réponse

Le **rights check** : confirmer que tu as le droit de contribuer du code issu d'une mission, qui peut porter une **licensing constraint**, et **attribuer** ce sur quoi tu t'es appuyé. Licensing et attribution décident si la contribution **peut être acceptée tout court** : c'est une gate qui passe **avant** la revue technique. La sauter, c'est laisser à l'équipe juridique un problème à défaire plus tard. Le canal, lui, est le dépôt de l'exemple Cookbook existant. La confusion à éviter : croire qu'une contribution est trop petite pour poser une question de droits.
