---
tags: [theme:ccdv-f, theme:skills, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Une équipe veut utiliser une Skill depuis la Messages API, et que cette Skill lise des fichiers du serveur de l'application. Qu'est-ce qui change par rapport à Claude Code ?

## Réponse

Sur la Messages API, les Skills sont en **beta**, avec deux headers : **`code-execution-2025-08-25`** et **`skills-2025-10-02`**. La Skill s'exécute **dans le code execution container**, pas dans l'environnement de l'application qui appelle : elle n'a pas accès à ses fichiers ni à ses outils locaux. Les headers sont versionnés : on vérifie la documentation avant la production (valeurs, passage en disponibilité générale, conteneur comme runtime). La confusion à éviter : supposer que la configuration de Claude Code ou de l'Agent SDK se transpose telle quelle à l'API.
