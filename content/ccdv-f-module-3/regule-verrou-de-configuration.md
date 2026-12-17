---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

Un client du secteur financier exige qu'aucun développeur ne puisse modifier l'authentification de l'intégration MCP pendant une fenêtre d'audit. Quel mécanisme répond à cette exigence ?

## Réponse

Les **enterprise managed settings** : une configuration de serveur **déployée par un administrateur**, que les utilisateurs ne peuvent pas surcharger. L'authentification est alors identique dans toute l'organisation et ne dépend pas de la justesse du fichier de settings de chaque développeur. La confusion à éviter : compter sur une configuration en project scope ou sur une consigne d'équipe, que chaque développeur peut modifier localement.
