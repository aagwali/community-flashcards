---
tags: [theme:ccdv-f, theme:prompting, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Pour « Résume ce paragraphe », un collègue ajoute un system prompt détaillé, des exemples few-shot et un schéma de sortie. Bonne pratique ?

## Réponse

Non : il faut **simplifier**. Empiler les quatre techniques se justifie pour un contrat de sortie bien défini, avec des cas limites couverts par des exemples. Une tâche simple n'a besoin ni de few-shot ni de schéma. La confusion à éviter : plus de techniques ne veut pas dire un meilleur prompt.
