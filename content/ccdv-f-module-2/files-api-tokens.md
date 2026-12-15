---
tags: [theme:ccdv-f, theme:multimodal, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Une équipe passe ses images au Files API et en conclut qu'elles ne pèsent plus rien dans la context window au fil des tours. A-t-elle raison ?

## Réponse

Non. Le `file_id` supprime la **charge transportée** (les octets de la requête), pas le **coût en contexte** : chaque image et chaque PDF consomment du context budget dès qu'ils figurent dans la requête, en visual tokens pour une image. Pour baisser le coût de traitement d'un fichier répété, c'est le **prompt caching** qui agit, s'il se trouve dans le préfixe identique. La confusion à éviter : le Files API règle le transport et la gestion du fichier, pas la taille du contexte.
