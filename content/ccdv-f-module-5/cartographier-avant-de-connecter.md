---
tags: [theme:ccdv-f, theme:securite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Pourquoi le cours demande-t-il de cartographier qui fait quoi **avant** de connecter les composants d'une application multi-composants ?

## Réponse

Parce que **chaque connexion crée un endroit** où l'identité, les secrets et l'input non fiable peuvent passer : connecter des composants **multiplie** ces endroits. Chaque composant apporte une capacité que les autres n'ont pas (orchestration, travail agentique, accès au système client). Cartographier d'abord permet d'**identifier chaque seam comme une boundary** et d'y prévoir son contrôle, au lieu de découvrir la boundary après coup. La confusion à éviter : brancher d'abord et sécuriser ensuite.
