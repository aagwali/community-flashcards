---
tags: [theme:ccdv-f, theme:tests, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Ton test functional vérifie qu'un appel à Claude renvoie un JSON qui parse, avec les champs `primary_date` et `issue` du bon type. Il passe. La date extraite peut-elle quand même être fausse ?

## Réponse

Oui : le **functional test** valide la **forme** de la réponse d'**un seul appel** (champs, types, réponse parseable), pas la justesse des valeurs ni le système autour de l'appel. La justesse des valeurs relève de l'**eval** et de ses cas notés. La confusion à éviter : prendre un test de forme pour une preuve de qualité.
