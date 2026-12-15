---
tags: [theme:ccdv-f, theme:streaming, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Un stream s'arrête avant `message_stop` (timeout, déconnexion). Que fais-tu du contenu déjà reçu ?

## Réponse

On le traite comme **provisoire** : on **jette le tour assistant partiel**, sans l'enregistrer dans l'historique, puis on fait un **retry** de la requête depuis le dernier tour complet. Enregistrer un tour à moitié construit est exactement ce qui casse la requête suivante. La confusion à éviter : ce qui a été collecté jusqu'à la coupure n'est pas une réponse, même courte.
