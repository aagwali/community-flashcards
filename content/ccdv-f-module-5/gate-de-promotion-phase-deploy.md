---
tags: [theme:ccdv-f, theme:lifecycle, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Placing the work in the systems lifecycle'
---

## Question

Dans quelle phase du lifecycle se placent « pinner le full model ID en gardant la version précédente » et « conditionner la promotion d'une version à l'eval avant la production » ?

## Réponse

Les deux en **Deploy**. Pinner la version et garder la précédente pour le rollback, c'est préparer la mise en production ; faire passer la nouvelle version contre la **pinned baseline** avant de la promouvoir, c'est la **gate** entre Deploy et la production complète. La phase **Test** écrit et fait tourner les evals pendant le développement ; la gate de promotion les **réutilise** pour décider du passage. La confusion à éviter : ranger la gate de promotion en Test parce qu'elle utilise une eval.
