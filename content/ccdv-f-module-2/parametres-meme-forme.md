---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Deux outils prennent exactement les mêmes paramètres (`{ query: string }`). Sur quoi Claude s'appuie-t-il pour choisir, et que faire ?

## Réponse

Claude route sur le **nom et la description** ; les types de paramètres ne sont qu'un signal secondaire. À signatures identiques, le routage ne repose plus que sur la description, et des descriptions proches deviennent indiscernables. On ajoute à chaque description le **domaine ou le déclencheur** propre à l'outil. Les paramètres qui se recouvrent sont la première source de mauvais appels. La confusion à éviter : un schéma typé ne départage pas deux outils de même forme.
