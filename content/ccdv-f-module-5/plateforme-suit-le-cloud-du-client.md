---
tags: [theme:ccdv-f, theme:deploiement, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Tu dois choisir la deployment platform d'un agent Claude pour un nouveau client. Quelle est en général la première question, et pourquoi ce n'est pas « quelle plateforme est la meilleure techniquement » ?

## Réponse

« **Sur quel cloud le client tourne-t-il déjà, et à quoi fait-il confiance ?** » Le même modèle tourne dans plusieurs environnements, et c'est le **cloud existant du client** qui décide le plus souvent : il y a déjà son **identity management** et ses **compliance agreements**. Choisir la plateforme qui correspond à son accord de conformité évite de refaire une data-residency review de zéro. La confusion à éviter : comparer les plateformes sur leurs features avant de regarder où le client est déjà.
