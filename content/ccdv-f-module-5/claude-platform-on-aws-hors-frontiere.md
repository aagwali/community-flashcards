---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Un client sur AWS exige que les données restent dans son AWS boundary. Ton collègue propose Claude Platform on AWS, « puisque ça passe par son compte AWS ». Qu'en dis-tu ?

## Réponse

**Claude Platform on AWS** s'utilise via le compte AWS du client, avec les model IDs et le lifecycle d'Anthropic, mais l'**inférence est opérée par Anthropic, hors de l'AWS boundary**. Pour garder les données dans l'AWS boundary configuré par le client, c'est **Claude in Amazon Bedrock** : AWS identity, données dans l'AWS boundary, regional routing possible. Claude Platform on AWS convient au client sur AWS qui veut surtout la parité avec l'API first-party. La confusion à éviter : croire que l'accès par le compte AWS implique le traitement dans l'AWS boundary.
