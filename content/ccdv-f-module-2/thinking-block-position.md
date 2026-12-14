---
tags: [theme:ccdv-f, theme:extended-thinking, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Extended Thinking
---

## Question

Après activation de l'extended thinking, le code qui lit la réponse dans le premier bloc du contenu ne trouve plus le texte. Que s'est-il passé ?

## Réponse

Le raisonnement revient comme un **bloc à part, le thinking block**, placé **avant** le bloc de texte qui porte la réponse. Sur les modèles récents, son contenu est même omis par défaut (on demande un résumé avec le réglage `display`). Le code parcourt les blocs **par type** au lieu de supposer une position. La confusion à éviter : le raisonnement ne se mélange pas au texte de la réponse, il occupe son propre bloc.

> Déduit du cours, qui place seulement le thinking block avant le bloc de la réponse : `content[0].text` vaut alors `undefined`.
