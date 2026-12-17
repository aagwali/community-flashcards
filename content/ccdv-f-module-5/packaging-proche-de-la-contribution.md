---
tags: [theme:ccdv-f, theme:contribution, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Moving an asset from private reuse into shared infrastructure a maintainer accepts'
---

## Question

Ton asset est déjà packaged for reuse pour ton équipe. Qu'est-ce que ce travail apporte déjà au maintainer d'un dépôt partagé, et que reste-t-il à faire ?

## Réponse

Les **parameters** montrent que l'asset se configure, les **documented assumptions** disent quel environnement il attend, l'**eval bundled** permet de confirmer qu'il marche. Un asset packaged pour la réutilisation interne est donc déjà proche de ce qu'un maintainer accepte. Il reste l'**exemple** qui le montre tourner, le **test** qui prouve le comportement et le **rights check**. La confusion à éviter : repartir de zéro pour contribuer alors que le packaging a fait l'essentiel.
