---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Tu choisis `auto` pour avoir moins de prompts sur une migration de base en production. Que fait le classifier, et peut-on s'y fier pour cette opération ?

## Réponse

En `auto`, tout est auto-approuvé, mais un **classifier distinct examine chaque action** et bloque ce qui dépasse la demande, vise une infrastructure inconnue ou semble dicté par un contenu hostile. Les migrations et déploiements en production sont bloqués par défaut. C'est une **research preview** : il réduit les prompts sans garantir la sécurité et ne remplace pas la revue des opérations sensibles. La confusion à éviter : y voir un gate humain.
