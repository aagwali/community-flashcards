---
tags: [theme:ccdv-f, theme:versioning, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Pour un prototype jetable qui ne touchera jamais la production, ton équipe met en place pin, rétention de la version précédente et promotion par l'eval. Est-ce nécessaire ?

## Réponse

Non. Pour un prototype qui ne touche jamais la production, un **moving alias** suffit : **le pin est pour ce qui est livré**. Pin, rétention et gate ajoutent un overhead de release process à chaque déploiement ; il se justifie quand une sortie change en silence pour des utilisateurs réels. La confusion à éviter : appliquer la discipline de production à ce qui n'y va pas, ou l'inverse.
