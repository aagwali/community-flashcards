---
tags: [theme:ccdv-f, theme:structured-outputs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Ton pipeline génère un nouveau schéma JSON à chaque requête, avec structured outputs activés. Pourquoi la latence et le coût montent-ils ?

## Réponse

La première requête sur un schéma est plus lente : l'API le **compile en grammaire**, mise en cache **24 h après sa dernière utilisation**. Un schéma qui change sans cesse repaie la compilation à chaque fois. En plus, l'API ajoute un system prompt décrivant le format, facturé en tokens d'entrée. La confusion à éviter : les activer partout par défaut ; un trafic régulier sur un schéma stable ne paie la compilation qu'une fois.
