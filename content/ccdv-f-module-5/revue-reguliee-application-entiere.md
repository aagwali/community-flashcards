---
tags: [theme:ccdv-f, theme:securite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Une revue réglementaire porte sur ton application multi-composants. Que dois-tu justifier, et sur quel périmètre ?

## Réponse

L'**audit logging**, les **décisions de data residency** et les **permission controls**, **sur l'application entière**, pas composant par composant isolément. Pour une residency régionale, ce sont en général **Bedrock ou Vertex AI**. L'éligibilité au **ZDR** et au **HIPAA BAA** se confirme **pour chaque composant** auprès de l'Anthropic Trust Center et de platform.claude.com avant le scoping. La confusion à éviter : supposer qu'une éligibilité acquise pour un composant couvre les autres.
