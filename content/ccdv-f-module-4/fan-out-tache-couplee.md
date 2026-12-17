---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Une tâche est lente, alors tu la répartis entre plusieurs subagents en parallèle. La latence baisse un peu, la facture triple, la qualité bouge à peine. Que s'est-il passé ?

## Réponse

La tâche ne se **décompose pas en parties indépendantes** : chaque étape dépend de la précédente, et les subagents s'attendent les uns les autres. Chacun consomme pourtant ses propres tokens dans sa propre context window : on paie le coût du **fan-out** sans le bénéfice du parallélisme. Retour à un **single agent avec un bon contexte**. Le code, travail fortement couplé, en est l'exemple type. La confusion à éviter : croire que paralléliser accélère tout travail.
