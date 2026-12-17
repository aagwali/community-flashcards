---
tags: [theme:ccdv-f, theme:tracing, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Un cas d'eval tombe à 0. Que doit enregistrer une trace, et qu'apporte-t-elle au-delà du score ?

## Réponse

Chaque **étape du run** : le prompt, les **tool calls**, les **sorties intermédiaires** et le **timing**. Elle transforme « le cas a échoué » en « étape 4 : le parser a levé une `KeyError` sur un champ que le modèle n'a pas renvoyé ». C'est l'écart entre une correction de cinq minutes et une journée à suivre le workflow à la main. Elle rend aussi un changement **reviewable** : on montre l'étape qui a bougé, pas seulement le score qui a baissé. La confusion à éviter : croire qu'une eval qui échoue dit où chercher.
