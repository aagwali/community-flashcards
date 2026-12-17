---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install"
---

## Question

Tu veux un workflow de release qui ne tourne **que** quand tu tapes `/release`, jamais parce que Claude a jugé qu'il s'appliquait. Tu crées un fichier dans `.claude/commands/`. Quel est le format recommandé, et quel réglage ?

## Réponse

Une **Skill** avec **`disable-model-invocation: true`** dans son frontmatter : elle s'invoque par `/release` et Claude ne la charge jamais de lui-même. Dans Claude Code, les Skills sont le format recommandé pour l'invocation explicite comme automatique ; `.claude/commands/` fonctionne encore, mais c'est le format legacy. La confusion à éviter : croire que l'invocation par `/nom` exige une custom command, alors qu'une Skill s'invoque aussi par son nom.
