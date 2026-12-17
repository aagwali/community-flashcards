---
tags: [theme:ccdv-f, theme:tests, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Les tests unit du parser passent, le test functional de l'appel au modèle passe, mais le test end-to-end échoue : le modèle répond de mémoire au lieu d'utiliser les documents récupérés. Quel niveau de test manquait ?

## Réponse

Le test d'**integration** sur le **seam** entre `retrieve()` et `build_prompt()`. `retrieve()` renvoie une liste de dictionnaires, `build_prompt()` attendait une chaîne : chaque côté passe ses propres tests, mais le contexte arrive mal formé. C'est au passage de relais que se cachent la plupart des **silent failures**. La cause racine : aucun **contrat de format** défini entre les deux étapes. La confusion à éviter : croire que deux composants testés isolément forment un flux testé.
