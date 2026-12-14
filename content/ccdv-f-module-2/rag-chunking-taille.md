---
tags: [theme:ccdv-f, theme:rag, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un RAG découpe sa doc paragraphe par paragraphe, sans recouvrement. Une règle énoncée à la fin d'un paragraphe, et dont l'exception figure au début du suivant, ne remonte jamais en entier. Que changer ?

## Réponse

Trop petits : un morceau n'a pas le **contexte** qui le rend utile. Trop grands : il **dilue la correspondance** avec du texte sans rapport. Par défaut, un découpage **par phrase ou par section avec un peu de recouvrement**, qui évite de **couper en deux** un fait à cheval sur une frontière. La confusion à éviter : le chunking découpe le **corpus** à retrouver, le tokenizer découpe le texte en tokens pour le modèle.
