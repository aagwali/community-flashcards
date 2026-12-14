---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design (Watch Out)
---

## Question

Claude rappelle `search_docs` alors que la réponse est déjà dans le contexte ; `get_context_summary` existe pour ce cas. Tu ajoutes à `search_docs` « ne pas appeler si la réponse est déjà dans la session ». Est-ce suffisant ?

## Réponse

Non : **les deux outils ont besoin de la frontière**. Chaque description dit quand l'utiliser et quand ne pas l'utiliser : `get_context_summary` reçoit aussi « seulement si la réponse est déjà dans la session ; ne pas l'utiliser pour chercher une information nouvelle ». Claude choisit en raisonnant sur toutes les descriptions à la fois ; une frontière posée d'un seul côté laisse l'autre ouverte. La confusion à éviter : corriger l'outil fautif ne suffit pas, c'est la paire qui se recouvre.
