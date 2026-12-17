---
tags: [theme:ccdv-f, theme:evals, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Trois sorties à noter : un label de classification, un objet JSON avec des champs requis, une justification d'un paragraphe. Quel grader pour chacune ?

## Réponse

| Sortie                   | Grader                                         | Limite                                          |
| ------------------------ | ---------------------------------------------- | ----------------------------------------------- |
| Une seule forme correcte | Exact or string match                          | Échoue sur toute paraphrase ou réordonnancement |
| Structure ou code        | Code-graded check (parse, plage, champ requis) | Dit que c'est bien formé, pas que c'est bon     |
| Qualité ouverte          | LLM-as-judge avec une rubric                   | Bruyant et coûteux tant qu'il n'est pas calibré |

Le grader suit la **forme de la sortie**. La confusion à éviter : vérifier qu'une justification est une chaîne non vide, ce qui ne dit rien de sa qualité.
