---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Une application déclare un outil. La réponse de l'API revient avec `stop_reason` `tool_use`, puis plus rien ne se passe : Claude n'obtient jamais la donnée. Qu'est-ce qui manque ?

## Réponse

L'**exécution par l'application**. Claude n'exécute aucun outil : il renvoie un bloc `tool_use` (nom, id unique, arguments) et son tour s'arrête. Le code exécute l'outil, puis fait une **nouvelle requête** avec les messages précédents et un `tool_result` de même id. La boucle n'est pas automatique. La confusion à éviter : le modèle ne garde pas de connexion ouverte en attendant le résultat, il est sans état entre deux appels.
