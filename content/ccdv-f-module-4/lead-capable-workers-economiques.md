---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Tu adoptes un orchestrator-worker. Faut-il le modèle le plus capable partout ?

## Réponse

Non : un **lead plus capable** et des **subagents moins chers**. On ne paie pas le tarif haut de gamme dans chaque contexte parallèle, ce qui réduit le multiplicateur de coût tout en gardant la qualité de coordination là où elle compte. Le système de recherche d'Anthropic associait ainsi un lead Opus à des subagents Sonnet. La confusion à éviter : aligner tous les agents sur le modèle du lead.
