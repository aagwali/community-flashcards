---
tags: [theme:ccdv-f, theme:multimodal, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Un schéma produit de référence figure dans chaque requête de la pipeline, et dans plusieurs tours d'une même conversation. Quel mode d'envoi ?

## Réponse

Le **Files API** : on charge le fichier **une fois** par un appel séparé, on reçoit un **`file_id`**, et chaque requête suivante porte l'ID à la place des octets. La charge de la requête tombe presque à zéro, et l'historique qui grandit ne transporte pas l'image à chaque tour. C'est aussi le choix propre quand la gestion des fichiers doit vivre à part des appels d'inférence. La confusion à éviter : renvoyer en base64 un fichier réutilisé, qui multiplie la charge à chaque requête.
