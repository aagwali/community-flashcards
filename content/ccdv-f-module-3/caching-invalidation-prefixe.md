---
tags: [theme:ccdv-f, theme:caching, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Un system prompt de 6 000 tokens commence par l'horodatage de la requête, et le breakpoint est placé à sa fin. Le cache ne sert jamais. Pourquoi, et comment ranger la requête ?

## Réponse

Le contenu doit être **identique jusqu'au breakpoint** : **un seul caractère changé avant lui invalide le cache** et force une nouvelle écriture. L'horodatage change à chaque requête. On met ce qui est stable avant le breakpoint et ce qui varie après. La requête est traitée dans l'ordre **tools, system prompt, messages** : un breakpoint après les tools met en cache leurs définitions tout en laissant les messages dynamiques. La confusion à éviter : croire que le cache tolère une petite différence.
