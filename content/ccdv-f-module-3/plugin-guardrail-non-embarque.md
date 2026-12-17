---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install"
---

## Question

Un auteur publie un plugin dont la Skill de nettoyage repose, sur sa machine, sur une deny rule `Bash(rm -rf:*)` de son `settings.json` et sur un hook `PreToolUse` qu'il n'a pas mis dans le bundle. Chez ses coéquipiers, que reste-t-il de cette protection ?

## Réponse

Rien. Un plugin n'emporte que **les composants qu'il bundle** (Skills, hooks, subagents, MCP servers). Une deny rule ou un hook dont l'auteur dépendait en local **n'est pas inclus s'il n'est pas explicitement listé** dans le bundle : la Skill s'installe, mais tourne sans le guardrail chez les autres. La confusion à éviter : croire qu'une Skill testée sous protection reste protégée une fois distribuée.
