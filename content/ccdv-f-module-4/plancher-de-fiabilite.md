---
tags: [theme:ccdv-f, theme:fiabilite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Une requête utilisateur doit aboutir en moins de quatre secondes avec jusqu'à trois retries d'une dépendance. Pour économiser, un collègue propose de passer à deux retries sur une dépendance lente. Recevable ?

## Réponse

Seulement s'il reste au-dessus du **reliability floor** : latency ceiling et retry budget sont fixés **d'abord**, et le coût s'optimise **au-dessus**, jamais en dessous. Si deux retries font dépasser le taux d'échec permis, on échange un coût plus bas contre plus de requêtes ratées. Une **eval baseline** fixée rend le plancher vérifiable : un changement qui fait passer le score sous la baseline échoue à la porte avant la mise en production. La confusion à éviter : remplacer une dépense visible par des défaillances silencieuses.
