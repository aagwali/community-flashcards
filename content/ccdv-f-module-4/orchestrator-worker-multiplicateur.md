---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Une question de recherche coûte environ 10 000 tokens à un single agent. Combien en version orchestrator-worker (un lead, quatre subagents), et quand cela vaut-il le coût ?

## Réponse

De l'ordre de **150 000 tokens** : Anthropic rapporte environ **15 fois** les tokens d'une conversation normale pour son système de recherche multi-agent, chaque subagent dépensant ses propres tokens d'input et d'output sur son propre contexte. Cela vaut le coût quand la tâche demande une **exploration parallèle** de parties indépendantes, comme une recherche sur de nombreuses sources séparées. Selon l'analyse d'Anthropic, l'usage de tokens explique l'essentiel des écarts de performance : l'architecture achète du calcul parallèle. La confusion à éviter : payer le multiplicateur pour un simple lookup déguisé en recherche.
