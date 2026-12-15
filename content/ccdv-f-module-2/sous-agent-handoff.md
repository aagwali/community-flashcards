---
tags: [theme:ccdv-f, theme:contexte, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un parent doit explorer un gros dépôt : le parcours encombrerait son contexte, mais la réponse tient en quelques lignes. Que faire, et que perd-on ?

## Réponse

Un **subagent** dans une **context window isolée**. Il reçoit la tâche délimitée, le **minimum de contexte** (résultats d'étapes antérieures utiles), ses outils et des exit conditions claires, puis **renvoie un résumé** que le parent collecte. On perd la **visibilité sur son cheminement** : les étapes intermédiaires disparaissent avec son contexte. La confusion à éviter : agrandir la fenêtre ne remplace pas la décomposition.
