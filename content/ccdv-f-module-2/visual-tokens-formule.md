---
tags: [theme:ccdv-f, theme:multimodal, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Une pipeline envoie des captures d'écran de 1 000 × 1 000 pixels. Combien de context budget coûte chacune, et comment le calcule-t-on ?

## Réponse

Claude lit une image par **patches** de 28 × 28 pixels, et chaque patch est un **visual token** : une image coûte **⌈largeur / 28⌉ × ⌈hauteur / 28⌉** visual tokens. Ici, 36 × 36 = **environ 1 296 visual tokens** ; dix captures haute résolution pèsent autant qu'un system prompt détaillé. Une image qui dépasse la résolution maximale du modèle (limite sur le grand côté et en visual tokens) est **réduite avant traitement**, et la formule s'applique aux dimensions réduites. La confusion à éviter : une image n'est pas gratuite en contexte, elle consomme le budget avant le premier caractère du prompt.
