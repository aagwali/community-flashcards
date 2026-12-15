---
tags: [theme:ccdv-f, theme:multimodal, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Une équipe a mesuré le coût en tokens de ses images sur des miniatures de test, avec le modèle standard. En production, elle passe au modèle le plus récent avec des originaux haute résolution, et les requêtes dépassent la limite. Qu'a-t-elle manqué ?

## Réponse

La résolution maximale (grand côté et plafond en visual tokens) **dépend du tier de modèle** : les modèles les plus récents acceptent des images bien plus grandes, donc un original haute résolution peut coûter beaucoup plus qu'une miniature. La formule doit tourner sur **la plus grande entrée attendue en production**, pas sur les fichiers de test, et les limites se vérifient sur la page Vision (Resolution and token cost) au moment du build. La correction tient souvent en une étape de **redimensionnement** de dix minutes, si on la décide avant d'écrire le code d'ingestion. La confusion à éviter : le coût mesuré sur le jeu de test ne vaut que pour ce modèle et ces tailles.
