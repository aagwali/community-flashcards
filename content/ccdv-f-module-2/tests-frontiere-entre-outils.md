---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design (Watch Out)
---

## Question

Tes outils ont des paramètres typés et tous les tests du chemin nominal passent. Peux-tu en conclure que Claude choisira le bon outil en production ?

## Réponse

Non. Types et tests nominaux prouvent que la **structure** est valide, pas que Claude **départage** deux outils quand une entrée tombe à la **frontière de deux descriptions qui se recouvrent**. À descriptions semblables, il tranche sur de petites différences de surface. C'est l'échec que les premiers tests ratent : on teste les entrées ambiguës, à la frontière. La confusion à éviter : un schéma valide n'est pas un schéma bien routé.
