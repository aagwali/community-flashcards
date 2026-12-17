---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Une banque régulée tourne sur Azure. Tu proposes Claude dans Microsoft Foundry en affirmant que « l'inférence reste chez Azure ». Qu'est-ce qui manque à ton raisonnement ?

## Réponse

Foundry propose Claude sous **deux hosting forms** : **Hosted on Azure** (certains modèles seulement, inférence de bout en bout sur l'infrastructure Azure) et **Hosted on Anthropic** (les autres modèles, inférence sur l'infrastructure d'Anthropic). Les hypothèses de residency dépendent donc **du hosting form du modèle précis** choisi. Pour un client régulé, on confirme avec Microsoft le hosting form et la répartition actuelle des modèles au moment du build. La confusion à éviter : supposer que passer par la plateforme du client garantit où tourne l'inférence.
