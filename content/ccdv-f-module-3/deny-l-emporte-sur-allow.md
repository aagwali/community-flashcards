---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Le project `.claude/settings.json` contient `allow: ["Read(.env)"]`, un autre niveau de settings contient `deny: ["Read(.env)"]`, et Claude Code tourne en `acceptEdits`. L'agent peut-il lire `.env` ?

## Réponse

Non. Les allow et deny rules se superposent au mode choisi, et **une deny rule l'emporte toujours sur une allow rule**, quel que soit le mode en vigueur. La confusion à éviter : croire qu'un allow placé à un niveau plus proche du projet défait un deny posé ailleurs.
