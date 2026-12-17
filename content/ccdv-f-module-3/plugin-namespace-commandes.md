---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install"
---

## Question

Deux plugins installés, `payments` et `billing`, livrent chacun une commande `run-tests`. Y a-t-il collision, comment les invoque-t-on, et que se passe-t-il si l'auteur renomme `payments` en `pay` ?

## Réponse

Pas de collision : les commandes d'un plugin sont **namespacées par le nom du plugin**, `/payments:run-tests` et `/billing:run-tests`. Le nom du plugin fait donc **partie de l'interface** : le renommer renomme toutes ses commandes, et casse les habitudes et scripts qui les appelaient. La confusion à éviter : traiter le nom du plugin comme une simple étiquette de distribution.
