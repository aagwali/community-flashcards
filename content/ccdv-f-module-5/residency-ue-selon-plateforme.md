---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Comparing platforms on latency, compliance, and cost so the choice survives review'
---

## Question

Un client exige une residency EU-only. Ton équipe propose l'API first-party, ou à défaut n'importe quel modèle Claude dans Microsoft Foundry. Qu'en dis-tu ?

## Réponse

L'**API first-party** peut **ne pas offrir** de residency UE : la couverture régionale se vérifie sur platform.claude.com. Une residency EU-only demande en général **Bedrock ou Vertex AI**. Dans **Foundry**, l'hébergement est **par modèle** : les modèles Hosted on Azure font l'inférence de bout en bout sur Azure, les modèles **Hosted on Anthropic ne satisfont pas** la residency régionale UE. On confirme avec Microsoft pour chaque modèle et chaque déploiement. La confusion à éviter : traiter la residency comme une propriété de la marque, alors qu'elle dépend de la plateforme, du modèle et de l'endpoint.
