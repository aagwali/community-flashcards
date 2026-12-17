---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Le modèle appelle un tool `list_documents` au début de chaque tour pour connaître les documents disponibles, une donnée fixe et sans paramètre. Quelle primitive MCP conviendrait mieux, et quelle précaution prendre ?

## Réponse

Une **resource** : de la donnée en lecture seule que le **client** récupère par son adresse et place directement dans le contexte, sans que le modèle appelle un tool. Ici une **direct resource** (adresse fixe, sans paramètre) ; une **templated resource** met un paramètre dans l'adresse (un document par identifiant). On la choisit quand une donnée connue doit être là dès le début du tour, de façon moins chère et plus prévisible qu'un tool call. Précaution : **le support des resources varie selon les clients MCP**, vérifier que le sien sait les injecter.
