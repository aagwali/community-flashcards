---
tags: [theme:ccdv-f, theme:contexte, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Comment une application garde-t-elle une longue conversation en vie ?

## Réponse

En **élaguant ou en résumant l'historique** avant chaque appel (la compaction, côté Claude Code). Le problème apparaît en production, où les entrées sont plus longues et les tours plus nombreux qu'en dev.
