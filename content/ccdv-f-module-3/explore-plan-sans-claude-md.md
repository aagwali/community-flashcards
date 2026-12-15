---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Tu délègues une recherche au subagent intégré Explore. Il propose une piste qui viole une règle de ton `CLAUDE.md`. Pourquoi, et que fallait-il utiliser ?

## Réponse

Les subagents intégrés **Explore et Plan ne chargent ni `CLAUDE.md` ni le git status**, pour rester rapides et peu coûteux : la règle n'était pas dans leur contexte. Le subagent **general-purpose** charge les deux. Quand les contraintes du projet doivent être respectées, prendre general-purpose ou un subagent custom qui charge les règles dont il a besoin. La confusion à éviter : croire que tout subagent hérite du contexte de projet.
