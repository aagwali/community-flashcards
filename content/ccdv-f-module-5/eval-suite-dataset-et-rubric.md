---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Une équipe partage son agent avec le dataset de son eval, mais garde la rubric du judge dans un notebook interne. Pourquoi l'équipe qui reprend l'agent ne peut-elle pas s'y fier ?

## Réponse

Une **Eval Suite** se livre **dataset et rubric ensemble** : c'est ce qui permet à une nouvelle équipe de la faire tourner **dans son propre contexte** et de confirmer que l'asset y marche encore. Sans la rubric, le dataset n'a pas de grader : personne ne peut dire si l'agent passe. On documente aussi ce que les scores veulent dire et la **baseline** à laquelle l'asset est épinglé. La confusion à éviter : croire que les cas suffisent sans la manière de les noter.
