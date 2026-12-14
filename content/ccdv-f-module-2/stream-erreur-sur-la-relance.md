---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Une erreur de validation de tool use apparaît sur une requête de relance. Ton équipe s'apprête à revoir le schéma de l'outil. Que vérifier d'abord ?

## Réponse

**Si le tour précédent a été assemblé depuis un stream**, et s'il a été enregistré avant `message_stop`. Un `tool_use` tronqué par un stream interrompu fait échouer la requête **suivante**, pas celle qui l'a produit : l'erreur pointe le mauvais endroit. La confusion à éviter : l'erreur apparaît sur la relance, sa cause est en amont.
