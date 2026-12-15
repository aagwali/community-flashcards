---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Un collègue place la vérification « interdit d'éditer `config/prod/` » dans un hook `PostToolUse` qui sort en code 2. L'édition interdite a quand même lieu. Pourquoi ?

## Réponse

`PostToolUse` s'exécute **après** l'appel : l'outil a déjà agi, le hook **ne peut pas le bloquer**. C'est la place des effets de bord (formatter, tests, audit log). Le blocage se fait en **`PreToolUse`**. La confusion à éviter : croire qu'un code de sortie bloquant suffit, quel que soit l'événement.
