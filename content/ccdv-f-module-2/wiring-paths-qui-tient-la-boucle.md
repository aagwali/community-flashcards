---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Messages API, Agent SDK, Claude Managed Agents : qu'est-ce qui change d'un wiring path à l'autre, et qu'est-ce qui ne change pas ?

## Réponse

Ce qui change : **qui fait tourner la boucle**. Avec la **Messages API**, ton code fait chaque itération, exécute les outils et ajoute les résultats ; tu possèdes tout. Avec l'**Agent SDK**, la boucle tourne **dans ton process** et le SDK fournit l'itération, la gestion du contexte et l'enregistrement des outils ; ton code exécute les outils. Avec **Managed Agents**, **Anthropic** fait tourner la boucle et la sandbox, et ton application envoie des événements et lit les résultats en server-sent events. Ce qui ne change pas : le pattern, une boucle qui appelle des outils, gère le contexte et tourne jusqu'au but. La confusion à éviter : choisir le path le plus rapide à prototyper plutôt que celui que dictent le déploiement et la conformité.
