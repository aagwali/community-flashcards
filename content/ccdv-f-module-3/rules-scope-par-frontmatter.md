---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Tu ranges un rules file dans `.claude/rules/database/sql.md`, sans champ `paths` dans son frontmatter, en comptant qu'il ne se charge que pour le code de la base. Quand se charge-t-il ?

## Réponse

**À chaque lancement, sans condition**, avec la même priorité que `CLAUDE.md`. Le scope vient du **glob `paths` dans le frontmatter YAML**, pas de l'emplacement du fichier : les sous-dossiers de `.claude/rules/` ne servent qu'à ranger. Avec `paths`, la règle n'entre dans le contexte que quand Claude travaille sur un fichier qui correspond au pattern. La confusion à éviter : croire que le dossier scope la règle.
