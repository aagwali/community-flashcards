---
tags: [theme:ccdv-f, theme:contexte, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Comment compacter une session dans l'API, et à quoi s'applique l'étiquette « bêta » du cours ?

## Réponse

Deux voies : la **compaction côté serveur**, stratégie documentée de l'API où la plateforme résume quand elle est configurée sur la requête, et la **synthèse manuelle côté client**, où on écrit soi-même le prompt du résumeur. La **bêta** porte sur la compaction côté serveur de l'API ; `/compact` est la commande de Claude Code. La confusion à éviter : confondre l'étiquette d'une fonction de l'API avec le statut de `/compact`.
