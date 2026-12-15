---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Tu ouvres une codebase inconnue pour une tâche à fort enjeu. Tu veux que Claude Code comprenne le code avant de toucher quoi que ce soit. Quel mode, et qu'est-ce qui est bloqué ?

## Réponse

Le **plan mode** : il maintient Claude Code dans la phase d'**exploration** (lectures seules, il recherche et propose) et **bloque toutes les éditions de fichiers et commandes shell jusqu'à ce que tu approuves un plan**. Claude Code enchaîne explore, plan, puis code. La confusion à éviter : confondre plan mode et default, qui demande confirmation avant chaque édition mais laisse l'agent agir.
