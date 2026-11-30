---
tags: [theme:ccdv-f, theme:structured-outputs, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Tu écris `{` au début du message de l'assistant pour que Claude continue en JSON, et tu actives aussi les JSON outputs. Que renvoie l'API ?

## Réponse

Les deux ne se combinent pas. Écrire soi-même le début de la réponse de l'assistant s'appelle le **prefilling**. Les JSON outputs contraignent toute la réponse à un schéma, et sont incompatibles avec le prefilling : la requête qui combine les deux est refusée avec une erreur 400. Sur les modèles récents (Opus 4.6 et suivants), le prefilling seul renvoie aussi une 400 : on obtient le format voulu avec les structured outputs ou des consignes dans le system prompt.
