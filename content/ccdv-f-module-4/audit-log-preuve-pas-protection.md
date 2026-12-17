---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Ton équipe présente l'audit log des actions de l'agent comme une protection contre la prompt injection. Qu'en dis-tu ?

## Réponse

L'audit log n'**empêche** rien : il agit après coup. C'est la **preuve** que demande une revue (chaque action privilégiée, l'identité qui l'a faite, le résultat) et l'outil d'investigation. Ce qui **bloque**, c'est le hook avant l'exécution, le least privilege et la sandbox. Le hook du cours fait les deux : il refuse l'action et l'écrit dans le log, si bien que le contrôle et sa preuve existent avant qu'on les demande. La confusion à éviter : confondre la trace d'un contrôle avec le contrôle.
