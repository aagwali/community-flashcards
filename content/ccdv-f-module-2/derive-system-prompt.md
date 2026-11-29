---
tags: [theme:ccdv-f, theme:prompting, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Au fil d'une longue conversation, Claude élargit la question posée et change de ton, de pire en pire à mesure qu'elle avance. Quelle technique manque ?

## Réponse

Un **system prompt**, ou un system prompt plus précis. C'est le contrat de comportement de toute la session : rôle, périmètre, format. Renvoyé avec chaque requête, il s'applique à tous les tours. La confusion à éviter : répéter la consigne dans les messages utilisateur, qui ne tient pas le périmètre d'un tour à l'autre.
