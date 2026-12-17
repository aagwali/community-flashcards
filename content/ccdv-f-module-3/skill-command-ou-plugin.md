---
tags: [theme:ccdv-f, theme:skills, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install'
---

## Question

Trois besoins : une checklist de revue de PR qui doit rester hors du contexte tant qu'on n'en a pas besoin ; une procédure fréquente que tu veux déclencher par son nom, sans dépendre d'une correspondance de description ; un setup qui tourne sur ta machine et que toute l'équipe doit avoir, versionné et identique. Quelle couche pour chacun ?

## Réponse

Une **Skill**, chargée quand sa description correspond à la tâche. Une **custom command**, point d'entrée explicite et prévisible ; aujourd'hui, une Skill invoquée par `/nom`, avec `disable-model-invocation: true` si elle ne doit jamais partir seule. Un **plugin**, bundle versionné de Skills, hooks, subagents et MCP servers, installé en une commande depuis un marketplace. La confusion à éviter : mettre dans une Skill ce qui doit s'appliquer à chaque session ; c'est le rôle de `CLAUDE.md`.
