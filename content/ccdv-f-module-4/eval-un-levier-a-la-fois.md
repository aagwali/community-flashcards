---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

En une itération, tu réécris le prompt, ajoutes deux exemples et changes de modèle. Le score de l'eval monte. Qu'as-tu appris ?

## Réponse

Rien sur la cause : trois **leviers** ont bougé ensemble. La boucle d'eval ne change **qu'un composant à la fois** : relancer, lire les résultats par cas, garder le changement seulement si le score monte. C'est plus lent par itération et plus rapide sur la vie de la fonctionnalité, parce qu'on apprend ce qui fait bouger le score. La confusion à éviter : croire gagner du temps en groupant les changements.
