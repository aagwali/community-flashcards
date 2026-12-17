---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Ton agent ne navigue pas sur le web : il lit des documents d'un drive partagé, des enregistrements de base et des emails. Est-il à l'abri de la prompt injection ?

## Réponse

Non : **tout contenu que l'agent lit et que quelqu'un d'autre peut écrire** est un vecteur. Un document partagé, un enregistrement de base, le corps d'un email, la sortie d'un tool qui a lui-même récupéré quelque chose ailleurs. L'injection peut être **indirecte** (posée pour une lecture future) et **cachée** (texte blanc, image, bas de page). La posture qui tient : tout ce que l'agent n'a pas écrit est une donnée, et toute action conséquente est contrainte et journalisée. La confusion à éviter : réduire la menace aux pages web.
