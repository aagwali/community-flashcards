---
tags: [theme:ccdv-f, theme:streaming, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Pendant un stream, le modèle tient-il un objet de réponse ouvert que ton code consulte ?

## Réponse

Non. **Chaque événement est un petit message qui décrit un seul changement** : un bloc commence, du texte ou de l'entrée s'y ajoute, un bloc finit, le message finit. Ton handler applique chaque événement à l'état partiel qu'il construit, et obtient à la fin le **même message** qu'un appel sans streaming. La confusion à éviter : l'état du message vit dans ton code, pas côté modèle.
