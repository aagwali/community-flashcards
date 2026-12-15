---
tags: [theme:ccdv-f, theme:memoire, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un collègue dit : « La Messages API est stateless, donc notre agent est forcément sans mémoire entre deux sessions. » Que confond-il ?

## Réponse

Deux niveaux. L'API est **stateless à chaque requête** : elle ne garde rien entre deux appels, et c'est l'application qui renvoie l'historique à chaque tour, y compris dans une tool-use loop. Le **memory scope** est un **choix de conception** de l'agent : l'application peut garder l'historique dans la conversation (in-context), l'écrire en base (external storage), en injecter un résumé (summarized memory) ou ne rien garder (stateless). La confusion à éviter : la mémoire d'un agent est construite par l'application, jamais fournie par l'API.
