---
tags: [theme:ccdv-f, theme:lifecycle, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Placing the work in the systems lifecycle'
---

## Question

Quelles sont les phases du systems lifecycle d'une application Claude, et ce qu'on y fait ?

## Réponse

1. **Requirements** : capturer les besoins fonctionnels et d'infrastructure.
2. **Design** : choisir la plateforme, le modèle et les trust boundaries.
3. **Build** : écrire l'agent, les tools et les prompts.
4. **Test** : evals, unit, integration et end-to-end.
5. **Deploy** : pinner la version, conditionner la promotion à l'eval.
6. **Operate** : instrumenter coût, latence et erreurs ; appliquer les guardrails.
7. **Iterate** : renvoyer ce qu'on apprend en production vers les requirements.

Ce sont les phases de tout système, avec le travail sur le modèle placé dedans. La confusion à éviter : traiter déploiement, versioning et boundaries comme des tâches sans lien, alors que chacune a sa phase.
