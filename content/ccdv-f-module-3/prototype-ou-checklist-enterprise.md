---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Un proof of concept connecte Claude à un service interne pour une démo, sans jamais toucher de données de production. Faut-il dérouler toute la checklist d'intégration enterprise ?

## Réponse

Non : OAuth par environnement, secret store, audit hooks et verrou par managed settings ne se justifient pas pour une intégration de démo. **Une habitude reste gratuite et recommandée : la credential dans une variable d'environnement**, jamais en clair dans la configuration. Le risque se concentre au passage vers la production : une intégration à credentials codées en dur, sans audit log ni verrou central, ne passe pas la revue de sécurité d'un client régulé. La confusion à éviter : soit tout appliquer à une démo, soit attendre la revue finale pour y penser, alors que ces exigences sont difficiles à ajouter après coup.
