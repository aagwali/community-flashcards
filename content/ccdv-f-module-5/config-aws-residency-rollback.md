---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Un client tourne sur AWS, a une exigence de data residency et doit pouvoir faire un rollback d'une mise à jour de modèle. Quelle configuration minimale : plateforme, identité, référence au modèle, rollback ?

## Réponse

**Amazon Bedrock** (Claude in Amazon Bedrock), avec une **AWS identity reference**, un **pinned full model ID**, et la **version pinnée précédente conservée**. Bedrock garde les données dans l'AWS boundary du client et offre le regional routing ; l'identité suit la plateforme, donc pas de clé API Anthropic ; le pin rend la mise à jour délibérée ; la rétention rend le rollback possible. La confusion à éviter : choisir l'API first-party pour ses features alors que la residency et le cloud du client décident.
