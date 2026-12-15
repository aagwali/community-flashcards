---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Une automatisation commente et peut bloquer les pull requests. Elle relit une modification sur du code que l'équipe a marqué sensible et conclut qu'elle est sûre, avec une grande confiance. Peut-on merger sans revue humaine ?

## Réponse

Non. **L'agent ne doit jamais être le seul gate sur du code marqué sensible** : son travail est une entrée pour une décision humaine, pas un remplacement. Une personne relit avant le merge, quelle que soit la confiance de l'agent ou de sa propre revue. La règle vaut aussi pour un agent qui tourne sans surveillance. La confusion à éviter : prendre une revue d'agent positive pour une approbation.
