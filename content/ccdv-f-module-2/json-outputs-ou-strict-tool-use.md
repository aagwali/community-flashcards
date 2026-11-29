---
tags: [theme:ccdv-f, theme:structured-outputs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Dans une boucle d'agent, un argument mal formé passé à un outil déclenche une mauvaise action. Quelle variante des structured outputs, et laquelle pour la réponse finale ?

## Réponse

Pour les arguments d'outil : **strict tool use**, `strict: true` sur la définition de l'outil, validé contre son input schema avant que ton code s'exécute. Pour la réponse finale que ton code consomme : **JSON outputs**, `output_config.format` de type `json_schema`. Les deux se cumulent dans une même requête. La confusion à éviter : les JSON outputs ne contraignent pas les appels d'outils.
