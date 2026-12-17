---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

En itérant sur ton prompt, tu passes de 12/20 à 20/20 sur ton eval. Qu'est-ce qui te dit que le prompt marchera sur des entrées que tu n'as pas imaginées ?

## Réponse

Rien, sans un **holdout set** : des cas tirés des vraies entrées et **tenus hors de la boucle d'itération**, qu'on ne regarde pas en réglant le prompt. Un score parfait sur les cas qu'on itère peut n'être qu'un **réglage sur ces cas**. Le holdout montre si le gain se généralise et révèle des entrées que le set de travail n'a pas (dans le cours, le message à deux dates). La confusion à éviter : prendre le holdout set pour la liste des cas limites ; il se définit par le fait d'être **tenu à l'écart**, pas par la difficulté de ses cas.
