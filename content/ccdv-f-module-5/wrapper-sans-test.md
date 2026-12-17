---
tags: [theme:ccdv-f, theme:contribution, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Moving an asset from private reuse into shared infrastructure a maintainer accepts'
---

## Question

Tu proposes au dépôt d'un tool une fonction qui wrappe une seule API, proprement. Le snippet est la fonction, et rien d'autre. Le canal est le bon, le code fait une seule chose : qu'est-ce qui manque ?

## Réponse

**Un test qui prouve que le wrapper se comporte comme prévu** (et, avec lui, un exemple qui le montre tourner). Sans test, le maintainer doit refaire ton raisonnement pour vérifier le résultat, et la PR part en fin de file. La barre à franchir est un exemple exécutable plus un test du comportement, **pas une description** du comportement. La confusion à éviter : croire qu'un code focalisé et lisible se vérifie tout seul.
