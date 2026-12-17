---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Ton classifieur de retry se base sur le status HTTP. Une réponse arrive en 200 avec `stop_reason: "refusal"`. Que se passe-t-il, et que faire ?

## Réponse

Le classifieur ne la voit pas : c'est un **200**. Le risque n'est pas un retry, mais de **traiter le refus comme une sortie valide** et de le passer à l'étape suivante. Il faut tester `stop_reason` explicitement, **échouer vite** (fail fast) : lever le refus vers l'appelant et le journaliser, sans retry. Le modèle a pris une **décision de contenu**, pas subi une erreur transitoire. La confusion à éviter : croire qu'un 200 est forcément une réponse exploitable.
