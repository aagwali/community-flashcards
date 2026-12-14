---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un agent doit tourner pendant deux heures et exécuter du code, et l'équipe ne veut ni tenir la boucle ouverte dans son process ni construire un environnement d'exécution sécurisé. Quel wiring path ?

## Réponse

**Claude Managed Agents** : Anthropic fait tourner la boucle et la **sandbox** côté serveur, et les sessions peuvent durer des minutes ou des heures. On définit une fois l'agent (modèle, system prompt, outils, serveurs MCP, skills) comme une **ressource d'API versionnée**, on y renvoie par son ID, on envoie des événements et on lit les résultats en server-sent events. En échange : des **sessions stateful stockées côté serveur**, et une surface en **public beta** (header `managed-agents-2026-04-01`) qui peut changer, donc un plan de migration. La confusion à éviter : Managed Agents ne retire pas la définition de l'agent, elle retire la boucle et la sandbox.
