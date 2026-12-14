---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un agent choisit le bon outil aux tours 1 à 4, puis le mauvais dès le tour 5 ; quatre résultats de 2 400 tokens sont dans le contexte. Quelle cause et quel correctif ?

## Réponse

Le **contexte accumulé** : quatre grands résultats (9 600 tokens) **repoussent les instructions** qui disent quel outil utiliser. On **élague les résultats après usage** et on **compacte avant le plafond**. Les tours 1 à 4 corrects écartent un défaut de description du schéma, et augmenter `max_tokens` n'y change rien. La confusion à éviter : une dégradation après un nombre fixe de tours se lit d'abord comme un contexte qui se remplit, pas comme un bug de schéma.
