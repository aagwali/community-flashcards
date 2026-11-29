---
tags: [theme:ccdv-f, theme:api, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Quand préférer une réponse en streaming à une réponse synchrone ?

## Réponse

Le synchrone attend la réponse complète en un seul morceau. Il convient aux réponses courtes et aux jobs backend sans personne qui attend. Le **streaming** convient quand la réponse est longue ou qu'un utilisateur regarde : la sortie s'affiche dès sa génération, au lieu d'un écran vide. Claude streame sur la même connexion HTTP en **server-sent events**, et le code réassemble les morceaux en message final.
