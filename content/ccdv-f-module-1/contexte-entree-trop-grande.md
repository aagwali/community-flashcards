---
tags: [theme:ccdv-f, theme:contexte, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Que se passe-t-il si l'entrée d'une requête dépasse déjà la fenêtre de contexte ?

## Réponse

La requête est **rejetée avec une erreur de validation**, avant que la génération ne commence. L'entrée, c'est toute la requête renvoyée à chaque appel (system prompt, historique complet, documents, résultats d'outils et nouveau message), pas seulement le dernier ajout. Avec 240 000 tokens d'historique et 11 000 ajoutés, l'entrée fait 251 000 : sur une fenêtre de 250 000, la requête est rejetée.
