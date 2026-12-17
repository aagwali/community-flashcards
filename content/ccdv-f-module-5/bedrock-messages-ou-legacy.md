---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Amazon Bedrock propose deux intégrations de Claude. Lesquelles, et quand choisir chacune ?

## Réponse

**Claude in Amazon Bedrock** : la **Messages API** à `/anthropic/v1/messages`, large parité de features avec l'API first-party (une liste de features non supportées existe, à vérifier), model ID au format préfixé `anthropic.`. C'est le choix par défaut d'un client AWS. **Claude on Amazon Bedrock (legacy)** : les APIs **InvokeModel/Converse**, avec des identifiants **versionnés par ARN** ; seulement pour un client qui a déjà une intégration de ce type et n'a pas migré. Dans les deux cas, les dates de retrait des partenaires diffèrent du calendrier d'Anthropic. La confusion à éviter : partir sur le legacy pour un nouveau projet.
