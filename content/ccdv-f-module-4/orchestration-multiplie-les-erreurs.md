---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Dans un orchestrator-worker, un subagent prend un 429 et n'a pas de backoff. Que se passe-t-il, et qu'en conclure ?

## Réponse

Il peut **bloquer toute la synthèse** : le lead attend un retour qui ne vient jamais. Répartir le travail **multiplie les points de défaillance** : chaque subagent a besoin du même classement retriable ou terminal, du même backoff et des mêmes fallbacks, appliqués indépendamment. L'orchestration ne remplace pas le failure handling, elle le **multiplie**. La confusion à éviter : croire que le lead absorbe les erreurs de ses workers.
