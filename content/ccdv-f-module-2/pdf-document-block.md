---
tags: [theme:ccdv-f, theme:multimodal, type:definition, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Comment envoie-t-on un PDF à Claude, et quels champs sont obligatoires ?

## Réponse

Dans un bloc de type **`document`**, pas `image`. Sa `source` suit le même schéma que pour une image : **base64** (avec `media_type: application/pdf`), **URL** ou **`file_id`** du Files API. Aucun champ de nom n'est requis : **`title`** (nom lisible) et **`context`** (métadonnées) sont **optionnels**. Le coût en contexte et la réutilisation par le Files API fonctionnent comme pour les images. La confusion à éviter : chercher un champ `name` obligatoire.
