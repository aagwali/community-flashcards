---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Ton `CLAUDE.md` dit « lance Prettier après chaque fichier édité ». Certaines éditions sortent quand même non formatées. Pourquoi, et quel mécanisme garantit le formatage à chaque fois ?

## Réponse

Une instruction de `CLAUDE.md` est suivie **la plupart du temps** : c'est le modèle qui décide de l'appliquer. Un **hook `PostToolUse`** sur les éditions lance Prettier **à chaque fois, sans exception**, parce qu'il se déclenche indépendamment de ce que décide le modèle. Un hook n'ajoute rien au contexte, au plus la sortie du script si on la renvoie à Claude. La confusion à éviter : renforcer la formulation de l'instruction au lieu de passer à un hook, qui fait la différence entre une convention et un guardrail.
