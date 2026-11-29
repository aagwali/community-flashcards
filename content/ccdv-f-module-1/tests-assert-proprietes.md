---
tags: [theme:ccdv-f, theme:evals, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Pourquoi un test qui compare le texte exact d'une réponse est-il fragile, et que tester à la place ?

## Réponse

Le sampling rend la sortie non déterministe : une même bonne réponse peut s'écrire de plusieurs façons. On vérifie plutôt une **propriété** : un champ requis est présent, une valeur est dans l'intervalle, la structure se parse. C'est le même réflexe qu'un test front qui cherche un élément dans le DOM plutôt que de comparer tout le HTML.
