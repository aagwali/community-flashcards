---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install"
---

## Question

Un administrateur pose dans les managed settings une allowlist de marketplaces qui ne contient que le dépôt interne de l'entreprise. Une semaine plus tard, personne ne voit ce marketplace sans le rajouter à la main. Qu'est-ce qui manque ?

## Réponse

L'allowlist **restreint** les sources que les utilisateurs ont le droit d'ajouter, mais **n'enregistre aucun marketplace**. Pour le pousser à tous sans qu'ils lancent `/plugin marketplace add`, il faut l'associer à **`extraKnownMarketplaces`** dans les managed settings. Un plugin déployé au scope managed prend la priorité et ne peut pas être surchargé par l'utilisateur ni par le projet. La confusion à éviter : confondre restreindre une source et la distribuer.
