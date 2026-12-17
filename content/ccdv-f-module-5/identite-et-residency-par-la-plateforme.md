---
tags: [theme:ccdv-f, theme:deploiement, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Un client régulé demande sous quelle identité agit ton agent et où ses données sont traitées. Ton équipe propose d'y répondre en ajoutant du code dans l'agent. Où se trouve la réponse ?

## Réponse

Dans la **plateforme**, pas dans le code. **Bedrock** utilise l'AWS identity et garde les données dans l'AWS boundary du client ; **Vertex AI** utilise Google Cloud identity (IAM) et son boundary. Les deux offrent un **regional routing** quand la residency est une contrainte. L'**API first-party** relève de l'identité et des conditions d'Anthropic. C'est pourquoi le choix de plateforme est une décision de sécurité. La confusion à éviter : croire qu'on peut corriger dans le code une plateforme qui ne répond pas à la residency.
