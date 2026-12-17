---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

Après la rotation d'une clé fuitée, deux services que personne n'avait recensés tombent en panne. Quelles deux habitudes auraient rendu cette rotation moins coûteuse ?

## Réponse

**Limiter chaque credential à l'accès le plus étroit** dont sa tâche a besoin, une credential par intégration : une clé qui fuit n'atteint que ce que cette intégration demandait, et sa rotation ne concerne qu'elle. **Tenir un registre des services qui utilisent chaque credential**, pour que la rotation ne découvre pas ses consommateurs en les cassant. La confusion à éviter : partager une même clé entre services par commodité, ce qui élargit à la fois la fuite et la panne.
