---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Comparing platforms on latency, compliance, and cost so the choice survives review'
---

## Question

Quel est le mécanisme de l'échec, et quel correctif cibler ?

```text
platform_selected = "team_default"   # chosen on familiarity
latency_test: measured from dev laptop -> 180ms (looked fine)
customer_region: eu-west, payload 12 KB
compliance_check: data residency = EU-only required
result: REJECTED  reason="data processed outside EU on selected platform"
```

## Réponse

Une plateforme choisie **par familiarité** traite les données hors de l'UE, et la latence a été mesurée au mauvais endroit. Le correctif : **remesurer la latence depuis eu-west** et **choisir la plateforme dont la région satisfait la residency EU-only**. Optimiser le parser pour les 180 ms du laptop ou ajouter du caching pour le coût traitent des dimensions qui ne sont pas la cause du rejet. La confusion à éviter : optimiser ce qui se mesure facilement au lieu de corriger la contrainte éliminatoire.
