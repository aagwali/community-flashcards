---
tags: [theme:ccdv-f, theme:prompting, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Ton classifieur de tickets trouve la bonne catégorie, mais renvoie tantôt `Billing`, tantôt `billing`, tantôt une phrase entière. Le routeur casse. Quelle technique manque ?

## Réponse

Une **output constraint** : le prompt n'a jamais fixé la forme de la réponse. On impose un seul label parmi un ensemble fermé, sans autre texte, et des exemples few-shot montrent la casse exacte. La confusion à éviter : décrire plus en détail chaque catégorie, qui traite le contenu alors que c'est la forme qui rate.
