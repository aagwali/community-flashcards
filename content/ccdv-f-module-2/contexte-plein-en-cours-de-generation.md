---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Une requête de 180 000 tokens tient dans la context window, mais la génération atteint la limite en route. Que renvoie l'API, et que doit faire l'application pour continuer ?

## Réponse

Les modèles actuels renvoient **la sortie déjà générée** avec le `stop_reason` **`model_context_window_exceeded`**. Rien n'est tronqué en silence : pour poursuivre, l'application **élague ou résume l'historique** avant la requête suivante. La confusion à éviter : l'erreur de validation est celle d'une entrée **déjà** trop grande, avant toute génération.
