---
tags: [theme:ccdv-f, theme:modeles, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Par quel modèle commencer, et quand en changer ?

## Réponse

On commence par **Sonnet**. On monte d'un niveau seulement quand une **eval** montre que la qualité n'est pas atteinte. On descend vers Haiku seulement quand une eval montre que la baisse de qualité est acceptable. La gamme évolue : on vérifie les modèles et leurs identifiants dans la documentation au moment de construire.
