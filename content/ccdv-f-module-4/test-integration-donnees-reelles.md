---
tags: [theme:ccdv-f, theme:tests, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Tu écris un test d'integration pour le passage de `retrieve()` à `build_prompt()`, en injectant à `build_prompt()` une chaîne de contexte écrite à la main. Le test passe. Qu'est-ce qui ne va pas ?

## Réponse

Il n'exerce pas le vrai passage de relais : il faut faire tourner les deux composants **ensemble, sur de vraies données récupérées**. Avec une entrée fabriquée au format que `build_prompt()` attend, le décalage (une liste de chunks là où une chaîne était attendue) ne peut pas apparaître. La confusion à éviter : remplacer un côté du seam par un mock, ce qui retire du test la seule chose qu'il devait vérifier.
