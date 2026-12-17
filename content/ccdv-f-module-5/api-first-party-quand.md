---
tags: [theme:ccdv-f, theme:deploiement, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Une startup sans engagement cloud ni contrainte de residency veut les dernières fonctionnalités de Claude dès leur sortie. Quelle plateforme, et comment pinner la version ?

## Réponse

L'**API Claude first-party** : l'environnement d'Anthropic, identité et conditions d'Anthropic, qui reçoit en général **les nouvelles features en premier**. C'est le choix quand le client n'a **aucune contrainte cloud ou de residency contraignante**. On pinne le **full model ID** et on garde le snapshot précédent. La confusion à éviter : passer par un cloud partenaire sans contrainte qui le justifie, et attendre les features qu'il n'a pas encore.
