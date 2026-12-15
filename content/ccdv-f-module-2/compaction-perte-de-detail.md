---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Deux sessions approchent de la limite de la context window : une traduction au fil de l'eau avec des consignes claires, et un compte rendu de réunion rédigé sur plusieurs échanges. Où la compaction est-elle sûre ?

## Réponse

Dans la **traduction** : la compaction remplace l'historique par un résumé plus court, et **ce que le résumé ne capture pas n'existe plus** pour Claude. Les textes déjà traduits n'ont plus d'intérêt et les consignes tiennent en peu de mots. Pour le compte rendu, les subtilités sont dans le détail et se perdent. La confusion à éviter : la compaction n'est pas neutre, elle choisit ce qui survit.
