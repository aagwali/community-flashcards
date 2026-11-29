---
tags: [theme:ccdv-f, theme:structured-outputs, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Tu écris `{` au début du message de l'assistant pour que Claude continue en JSON, et tu actives aussi les JSON outputs. Que se passe-t-il ?

## Réponse

Les deux ne se combinent pas. Écrire soi-même le début de la réponse de l'assistant s'appelle le **prefilling**. Les JSON outputs contraignent toute la réponse à un schéma, et sont incompatibles avec le prefilling sur une même requête : on choisit l'un ou l'autre selon la tâche.
