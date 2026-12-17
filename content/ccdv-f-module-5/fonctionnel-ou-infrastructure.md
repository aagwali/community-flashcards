---
tags: [theme:ccdv-f, theme:requirements, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — From business requirements to functional and infrastructure requirements'
---

## Question

Une banque européenne régulée veut un agent qui résume les appels clients pour son support. Classe ces deux exigences : « un humain approuve chaque résumé avant qu'il soit stocké » et « les transcripts sont traités dans l'UE ».

## Réponse

La première est **fonctionnelle** : elle décrit un **comportement** du système, vérifiable. La seconde est une **infrastructure requirement** (residency) : elle décrit la **contrainte sous laquelle** le système tourne. Le test : la phrase dit-elle ce que fait l'agent, ou où et comment il est déployé ? Et elle doit être vérifiable : « rapide et précis » n'est ni l'une ni l'autre. La confusion à éviter : classer la validation humaine en infrastructure parce qu'elle vient d'une exigence de conformité.
