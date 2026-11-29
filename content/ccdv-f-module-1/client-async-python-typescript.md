---
tags: [theme:ccdv-f, theme:api, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

En TypeScript, faut-il une classe de client asynchrone dédiée, comme `AsyncAnthropic` en Python ?

## Réponse

Non. En Python, `AsyncAnthropic` est un client séparé, en async/await non bloquant. En TypeScript, le client `Anthropic` standard est déjà **basé sur des Promises** : on fait directement `await` sur les appels. Il n'existe pas de classe asynchrone séparée.
