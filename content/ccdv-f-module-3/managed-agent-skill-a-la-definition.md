---
tags: [theme:ccdv-f, theme:skills, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install'
---

## Question

Sur Claude Managed Agents, tu veux donner une nouvelle Skill à un agent déjà en service. Tu l'ajoutes au moment d'ouvrir une session. Pourquoi ça ne marche pas, et où la Skill est-elle chargée ?

## Réponse

Les Skills s'attachent **à la définition de l'agent** (la ressource API qui nomme modèle, system prompt, tools, MCP servers et Skills), **pas au moment de la session** : on met à jour la définition de l'agent. Anthropic charge la Skill **côté serveur** quand l'agent tourne, il n'y a pas d'étape de découverte sur ton système de fichiers. La description reste le critère qui fait charger la Skill au bon moment, comme dans tous les runtimes. La confusion à éviter : confondre « pas de découverte sur disque » et « Skill toujours chargée ».
