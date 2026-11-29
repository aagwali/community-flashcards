---
tags:
  [
    theme:ccdv-f,
    theme:modeles,
    theme:raisonnement,
    theme:sampling,
    type:piege,
    niveau:fondation,
    lang:agnostique,
  ]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Après le passage à un modèle Claude de dernière génération, des requêtes qui marchaient renvoient une erreur 400. Quelle est la cause probable, et quelle correction appliquer ?

## Réponse

La requête envoie un paramètre que les modèles récents refusent. `temperature`, `top_p` ou `top_k` : on les retire et on oriente le comportement par le prompt. `budget_tokens` (déprécié) : on le remplace par l'**effort** de l'adaptive thinking. Le réflexe : vérifier le support des paramètres du nouveau modèle dans la référence de l'API, et passer une **eval de régression** avant de migrer.
