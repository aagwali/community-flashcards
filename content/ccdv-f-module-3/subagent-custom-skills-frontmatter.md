---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Tu veux qu'un subagent applique une Skill du projet. Tu comptes sur un subagent intégré, puis sur un subagent custom de `.claude/agents/` sans configuration particulière. Lequel la voit ?

## Réponse

Aucun des deux. Les **agents intégrés n'ont pas de Skills préchargées**, et un **subagent custom ne voit pas les Skills automatiquement** : il faut **lister la Skill dans le frontmatter de l'agent**. Pour un comportement porté par une Skill, la voie est donc un subagent custom qui la déclare. La confusion à éviter : croire qu'une Skill du projet est visible partout où Claude Code tourne.
