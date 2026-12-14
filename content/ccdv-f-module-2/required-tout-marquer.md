---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Pour être sûr de recevoir tous les paramètres, un développeur met tous les champs de l'`input_schema` dans `required`. Conséquence ?

## Réponse

Claude doit **inventer des valeurs** pour les champs qu'il n'a aucune base pour remplir. On ne marque requis que ce sans quoi l'appel n'a pas de sens ; le reste est **optionnel**, avec un défaut dans la signature de la fonction, et Claude peut l'omettre plutôt que deviner. La confusion à éviter : requis ne garantit pas une vraie valeur, seulement une valeur.
