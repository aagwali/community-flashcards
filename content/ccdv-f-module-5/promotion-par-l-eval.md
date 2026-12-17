---
tags: [theme:ccdv-f, theme:versioning, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Une nouvelle version de modèle est disponible. Ton déploiement est pinné. Comment la fais-tu passer en production ?

## Réponse

On **conditionne la promotion à l'eval suite** : envoyer la nouvelle version sur **une portion du trafic**, **comparer à la pinned baseline**, puis **promouvoir ou rollback** selon le résultat. C'est là que l'eval cesse d'être un test ponctuel et devient la **deployment gate**. Le prompt et l'asset sont versionnés avec le code, et la version précédente reste disponible. La confusion à éviter : changer la ligne du model ID et déployer, en traitant le pin comme une simple mise à jour de dépendance.
