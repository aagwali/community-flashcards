---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Une fonctionnalité renvoie toujours un seul format fixe, vérifiable par une règle. L'équipe veut ajouter un LLM-as-judge « pour être complet ». Qu'en penses-tu ?

## Réponse

Inutile : pour une sortie de format fixe, un **code check seul suffit** et on se passe du judge. Le judge ajoute un appel au modèle par cas, donc du **coût** et de la **variance**, sans signal en plus. La confusion à éviter : croire que le grader le plus sophistiqué est toujours le plus sûr.
