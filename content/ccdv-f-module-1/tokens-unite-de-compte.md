---
tags: [theme:ccdv-f, theme:tokens, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

En quelle unité Claude compte-t-il ce qu'il lit, ce qu'il produit et ce qu'il facture ?

## Réponse

En **tokens**, ni en caractères ni en mots. Tout est compté : prompt, historique, définitions d'outils, résultats d'outils et réponse générée. Le token est à la fois l'unité de facturation et l'unité de budget de la fenêtre de contexte.
