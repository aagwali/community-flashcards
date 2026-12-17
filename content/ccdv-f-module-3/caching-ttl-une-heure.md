---
tags: [theme:ccdv-f, theme:caching, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server"
---

## Question

Un agent fait une étape toutes les 10 à 15 minutes, avec un long system prompt mis en cache. La facture montre des écritures de cache à chaque étape et presque aucune lecture. Pourquoi, et quel réglage ?

## Réponse

La durée de vie par défaut est de **5 minutes depuis la dernière lecture** : elle expire entre deux étapes, et on repaie l'écriture sans bénéfice. On passe le breakpoint en **`ttl` de `1h`**, fait pour les charges avec de longs intervalles entre requêtes. Les 5 minutes conviennent à un échange où les requêtes arrivent toutes les quelques minutes, puisque chaque lecture remet l'horloge à zéro. La confusion à éviter : croire que le TTL se compte depuis l'écriture.
