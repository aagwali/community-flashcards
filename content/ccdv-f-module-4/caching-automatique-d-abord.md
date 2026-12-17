---
tags: [theme:ccdv-f, theme:caching, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Tu mets en place le prompt caching sur une conversation qui s'allonge à chaque tour. Faut-il commencer par placer des breakpoints `cache_control` à la main ?

## Réponse

Non : le cours recommande de commencer par le **mode automatique**, un seul flag de cache au niveau de la requête, et le système gère les breakpoints à mesure que la conversation grandit. Les **breakpoints explicites** (`cache_control` sur un bloc précis, tout est mis en cache jusqu'à ce bloc inclus) viennent ensuite, quand on veut contrôler l'endroit exact. Dans les deux cas, ce qui suit le dernier breakpoint est traité normalement. Les meilleurs candidats restent un long system prompt et un gros tool schema. La confusion à éviter : partir sur des breakpoints manuels avant d'en avoir besoin.
