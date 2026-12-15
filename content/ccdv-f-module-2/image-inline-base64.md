---
tags: [theme:ccdv-f, theme:multimodal, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Un ingénieur support envoie une seule fois la capture d'écran d'un bug d'interface. Quel mode d'envoi, et pourquoi pas les autres ?

## Réponse

**Inline base64** : les octets de l'image, encodés en base64, vont directement dans le bloc du message. Pour une image ponctuelle, une étape d'upload ajouterait de la complexité sans gain. Son coût : la charge encodée **voyage avec chaque requête**, ce qui gonfle la taille et la latence ; une image renvoyée souvent multiplie ce coût, et c'est alors le **Files API** qui convient. Le Message Batches API ne concerne pas l'encodage, il traite le volume. La confusion à éviter : base64 est le bon choix pour l'unique, pas pour le répété.
