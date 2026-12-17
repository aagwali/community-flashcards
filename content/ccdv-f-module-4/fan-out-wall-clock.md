---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Paralléliser une tâche entre subagents réduit-il toujours sa latence ?

## Réponse

Non : des subagents en parallèle peuvent réduire le **wall-clock time** (le temps réel écoulé, fixé par le subagent le plus lent) sur du travail **indépendant**, mais ils ajoutent une **latence de coordination** : la planification par le lead avant le **fan-out**, la synthèse après. Sur une tâche couplée, ce surcoût n'est compensé par rien. La confusion à éviter : additionner les gains du parallélisme sans compter le plan et la synthèse.
