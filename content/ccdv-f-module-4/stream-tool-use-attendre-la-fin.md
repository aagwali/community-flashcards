---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

En streaming avec des tools, ton code exécute un `tool_use` dès son `content_block_start`, puis complète son input au fil des événements. Les tools reçoivent des inputs mal formés. Que changer ?

## Réponse

**Accumuler les deltas par index** : le `partial_json` de chaque `input_json_delta` s'ajoute au bloc de son index, et l'on ne reconstruit les tool calls (`json.loads` de l'input accumulé) qu'**après la fermeture du stream**. Un bloc `tool_use` n'est pas sûr avant. Si le stream casse en cours de réponse, c'est une défaillance transitoire : on **retente toute la requête**, on ne transmet pas la sortie partielle. La confusion à éviter : traiter un bloc `tool_use` en cours de stream comme un appel complet.
