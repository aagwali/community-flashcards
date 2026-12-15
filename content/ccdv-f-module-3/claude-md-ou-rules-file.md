---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Deux contraintes : « ne jamais modifier le schéma de la base » et « tout SQL du module database doit poser une transaction boundary explicite ». Où mets-tu chacune ?

## Réponse

La première s'applique partout : **`CLAUDE.md`**. La seconde ne concerne qu'une partie du code : un **rules file** `.claude/rules/database.md` avec en frontmatter `paths: ["src/db/**/*.sql"]`, pour qu'elle n'entre dans le contexte que sur ces fichiers. La confusion à éviter : tout mettre dans `CLAUDE.md`, où une consigne locale devient du bruit partout ailleurs et dilue les règles universelles.
