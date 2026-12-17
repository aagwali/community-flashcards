---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Pour une revue en environnement régulé, ton system prompt interdit à l'agent d'écrire hors de `/workspace/output`. Le relecteur refuse ce contrôle. Que lui montrer à la place ?

## Réponse

Un **hook `PreToolUse`** qui s'exécute avant chaque tool call : pour `write_file` hors du chemin permis, il renvoie `permissionDecision: "deny"` avec une raison, et journalise l'action bloquée comme chaque action privilégiée permise. Une règle qui ne vit que dans un prompt **n'est pas appliquée** ; un hook avant l'exécution est un **enforced control**. Avec plusieurs hooks ou règles, **deny l'emporte sur ask, qui l'emporte sur allow**. La confusion à éviter : présenter une instruction comme un contrôle de sécurité.
