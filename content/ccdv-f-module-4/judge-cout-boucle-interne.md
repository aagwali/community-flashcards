---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Ton eval de 1 000 cas est notée par un LLM-as-judge, et tu la lances à chaque commit. La facture et la durée explosent. Quelle organisation adopter ?

## Réponse

Noter le **format et la structure par code à chaque commit** : ces checks tournent en local et ne coûtent presque rien. Réserver le **judge à une passe de qualité planifiée**, plus lente. Un judge, c'est un appel API de plus par cas, soit 1 000 appels à chaque exécution. La confusion à éviter : choisir le grader sur le signal seul, sans compter la fréquence à laquelle on peut se le payer.
