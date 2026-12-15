---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Quatre connaissances de projet : une contrainte qui vaut partout ; une consigne qui ne concerne que `src/db/` ; un interdit qui doit tenir sans exception ; une investigation dont la sortie encombrerait la session. Quel mécanisme pour chacune, et que coûte-t-il en contexte ?

## Réponse

**`CLAUDE.md`** : chargé à chaque session, coût permanent qui dilue avec la taille. **Rules file scopé par `paths`** : n'entre dans le contexte que sur les fichiers qui correspondent. **Hook** : n'ajoute rien au contexte, au plus la sortie du script. **Subagent** : contexte isolé, ne renvoie qu'un résumé. La confusion à éviter : arbitrer seulement sur la fiabilité ; chaque mécanisme échange du coût de contexte contre de la fiabilité d'application.
