---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Une équipe a prototypé son agent avec l'Agent SDK en local et veut passer sur Managed Agents pour la production. Peut-elle exporter sa configuration telle quelle ?

## Réponse

Non. La définition de l'agent se reporte **sur le fond**, mais pas **dans sa forme** : l'Agent SDK la tient dans le code et le système de fichiers, Managed Agents la tient comme une **ressource d'API versionnée**. Il faut prévoir une **réécriture**. La confusion à éviter : attendre un export direct d'un path à l'autre.
