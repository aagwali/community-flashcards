---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Tu veux qu'aucune session ne puisse éditer `config/prod/`, quel que soit le permission mode. Quel hook, et comment bloque-t-il l'appel ?

## Réponse

Un hook **`PreToolUse`**, avec un matcher sur les outils d'édition : il s'exécute **avant** l'appel, l'examine, et **sort avec le code 2** pour le bloquer, en écrivant la raison sur **stderr**, que l'agent voit comme feedback. La contrainte s'applique à chaque appel de chaque session, quel que soit le mode. La confusion à éviter : compter sur une consigne de `CLAUDE.md` pour un contrôle d'accès.
