---
tags: [theme:ccdv-f, theme:extended-thinking, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Extended Thinking
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Thinking actif, boucle d'outils. Claude a répondu avec `stop_reason` `tool_use`, son tour est terminé. Ton code en conclut qu'il peut retirer le thinking block de ce tour avant d'envoyer le `tool_result`. La requête est rejetée. Où est l'erreur ?

## Réponse

Le tour assistant se termine bien sur `tool_use`, et le `tool_result` part dans un tour de rôle `user`. Mais la **boucle d'outils forme un tout** jusqu'à la réponse finale (`end_turn`) : pendant toute la boucle, la **règle du carry-back** impose de renvoyer les thinking blocks intacts, et le réglage du thinking ne change pas. La confusion à éviter : fin d'un tour assistant ne veut pas dire fin de la boucle.

> Dans une application, le harness fait cette boucle à ta place : c'est pour ça qu'on ne voit jamais ses allers-retours.
