---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Comparing platforms on latency, compliance, and cost so the choice survives review'
---

## Question

Pour un client régulé, une équipe prend la plateforme qu'elle connaît. L'intégration va vite, les tests fonctionnels passent. À la security review, le placement est rejeté et tout est reconstruit ailleurs. Quelle était l'erreur ?

## Réponse

La familiarité a optimisé **le mauvais test** : elle répondait à « peut-on construire vite ? », pas à « le client a-t-il le droit de faire tourner ça ? ». **Facile à construire** et **autorisé à livrer** sont deux critères différents. La contrainte de residency n'avait pas été posée au **scoping** ; elle est arrivée à la go/no-go review, l'endroit le plus cher pour la découvrir, puisque le build était fini. Vérifier tôt coûte une scoping conversation ; vérifier tard, une reconstruction. La confusion à éviter : choisir la plateforme sur ce qu'on connaît plutôt que sur ce dont le client a besoin.
