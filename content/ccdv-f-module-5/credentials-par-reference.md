---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

En paramétrant ton agent template, tu ajoutes la clé API du client comme valeur par défaut dans le fichier de configuration livré avec le package. Qu'est-ce qui ne va pas ?

## Réponse

La checklist demande les **credentials by reference** : la configuration nomme **où** trouver le secret (une variable d'environnement, un secret manager), jamais la valeur elle-même. Une clé en default part avec le package chez chaque équipe qui le réutilise. Les autres valeurs à paramétrer sont les prompts, les paths, les scopes et les thresholds. La confusion à éviter : croire qu'un secret est « paramétré » parce qu'il a quitté le code pour la configuration.
