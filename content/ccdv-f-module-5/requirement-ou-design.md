---
tags: [theme:ccdv-f, theme:lifecycle, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Placing the work in the systems lifecycle'
---

## Question

Dans quelle phase du lifecycle placer « décider que les données doivent être traitées dans une région donnée », et dans laquelle « choisir Amazon Bedrock parce que le client y a sa compliance posture » ?

## Réponse

La première est en **Requirements** : c'est une **contrainte** (residency), qui ne dit pas encore comment la satisfaire. La seconde est en **Design** : c'est une **solution** choisie pour satisfaire les exigences (la plateforme, le modèle, les trust boundaries). Le requirement dit « où les données doivent être traitées », le design dit « sur quoi on déploie ». La confusion à éviter : mettre un choix de plateforme en Requirements parce qu'il est motivé par la conformité.
