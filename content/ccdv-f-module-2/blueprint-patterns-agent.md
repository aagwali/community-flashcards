---
tags: [theme:ccdv-f, theme:memoire, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Le blueprint de l'examen range plusieurs patterns de conception d'agent sous l'objectif mémoire. Lesquels, et que fait chacun ?

## Réponse

La **tool-use loop** : le modèle appelle un outil, lit le résultat et continue. La **multi-step task decomposition** : un but découpé en sous-tâches ordonnées. Le **planning-and-execution** : décider du plan d'un côté, l'exécuter de l'autre, la séparation que garde le human-in-the-loop placé après la planification. Le **memory scope** : ce qui survit une fois la boucle terminée. La confusion à éviter : decomposition découpe le but, planning-and-execution sépare la décision de l'action.
