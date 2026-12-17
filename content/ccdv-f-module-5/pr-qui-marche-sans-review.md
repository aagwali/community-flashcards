---
tags: [theme:ccdv-f, theme:contribution, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Moving an asset from private reuse into shared infrastructure a maintainer accepts'
---

## Question

Ta PR est ouverte depuis trois semaines sans review. Le code est correct, tu l'utilises tous les jours. Que te dit le maintainer ?

## Réponse

« Ça marche probablement chez toi, mais je ne peux pas le savoir. » Il n'y a **pas de test** qu'il puisse lancer, **pas d'exemple** qui prouve le comportement, **rien sur les assumptions** d'environnement. Une contribution que le reviewer ne peut pas vérifier attend en fin de file que quelqu'un ait le temps de reconstruire ce qu'elle fait. Ces trois éléments paraissent évidents à l'auteur, parce qu'il a déjà le contexte manquant. La confusion à éviter : croire qu'une PR stagne sur la qualité du code, alors qu'elle stagne sur ce que le reviewer ne peut pas vérifier.
