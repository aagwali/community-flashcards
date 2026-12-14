---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Ton code reçoit un `tool_use`, envoie d'abord un message de relance à Claude, et ne joint le `tool_result` qu'au tour d'après. La requête échoue. Pourquoi ?

## Réponse

**Chaque `tool_use` d'un tour assistant doit recevoir son `tool_result` dans le tour utilisateur qui suit immédiatement.** Un résultat manquant, placé dans un tour ultérieur, ou des tours dans le désordre font échouer la validation de l'API. La confusion à éviter : c'est une contrainte structurelle, qu'aucun prompt ne corrige ; le code doit produire la bonne séquence à chaque requête.
