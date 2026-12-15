---
tags: [theme:ccdv-f, theme:multimodal, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Pour respecter la data residency UE, une équipe passe par Bedrock. Elle comptait sur le Files API pour ses PDF réutilisés. Que vérifier ?

## Réponse

La **disponibilité** : le Files API est **en beta** et **n'est pas disponible sur Bedrock ni sur Vertex AI** ; on vérifie la disponibilité sur sa plateforme de déploiement. Sur ces routes, il faut donc un autre mode d'envoi (base64 ou URL) et, pour le coût du fichier répété, le prompt caching. La confusion à éviter : une fonction de l'API Anthropic en direct n'existe pas forcément sur les routes cloud imposées par la conformité.
