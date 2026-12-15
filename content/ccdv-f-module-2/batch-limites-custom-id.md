---
tags: [theme:ccdv-f, theme:batch, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Un batch de 5 000 classifications se termine, et le code associe chaque résultat à l'entrée de même rang dans la liste soumise. Les étiquettes sont mélangées. Que fallait-il faire, et quelles sont les limites d'un batch ?

## Réponse

Les résultats reviennent **dans un ordre arbitraire**, pas dans l'ordre de soumission : on met un **`custom_id`** sur chaque requête et on rapproche les résultats par cet identifiant. Un batch accepte **jusqu'à 100 000 requêtes ou 256 Mo**, selon la limite atteinte en premier ; on interroge (poll) son statut jusqu'à la fin, avec une latence non déterministe qui peut aller jusqu'à 24 h. La confusion à éviter : supposer que l'ordre des résultats suit l'ordre des requêtes.
