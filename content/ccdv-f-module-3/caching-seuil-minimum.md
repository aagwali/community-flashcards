---
tags: [theme:ccdv-f, theme:caching, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Tu poses un breakpoint `cache_control` sur un system prompt de 600 tokens. Les réponses ne montrent aucune lecture de cache. Le breakpoint est-il mal placé ?

## Réponse

Pas forcément : le caching ne s'applique **qu'au-dessus d'un seuil minimal de tokens** (**1 024** pour la plupart des modèles actuels, selon le cours ; le seuil varie selon le modèle). En dessous, rien n'est mis en cache, même avec un breakpoint. Il n'existe pas non plus de réglage global : le cache ne s'active que par un breakpoint. La confusion à éviter : chercher une erreur de placement quand le préfixe est simplement trop court.
