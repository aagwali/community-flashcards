---
tags: [theme:ccdv-f, theme:prompting, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Claude a bien compris la tâche, mais renvoie sa réponse dans une structure que tu n'as jamais demandée. Quelle technique manque ?

## Réponse

Des **exemples few-shot** : une paire entrée-sortie correcte montre le format exact, qu'une description écrite ne suffit pas à fixer. La confusion à éviter : la contrainte **énonce** le format, l'exemple le **montre** ; quand la structure est inventée, c'est l'exemple qui manque.
