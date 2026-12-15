---
tags: [theme:ccdv-f, theme:batch, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Chaque nuit, une pipeline classe des milliers d'images selon une taxonomie fixe, avec la même image de référence dans chaque requête. Quels mécanismes combiner, et quelles sont les deux erreurs qui cassent la combinaison ?

## Réponse

Le **Files API** évite les uploads redondants, le **Message Batches API** absorbe la latence à moindre coût par token, et les **structured outputs** gardent des résultats lisibles par la machine. Les deux erreurs : **mal lire la latence**, en mettant du batch dans un flux où un utilisateur attend (le système passe les tests et échoue en production) ; **sous-estimer le coût en contexte**, avec plusieurs grandes images par requête qui dépassent les limites à l'échelle. La confusion à éviter : batch et multimodal vont ensemble hors ligne, jamais devant un utilisateur qui attend.
