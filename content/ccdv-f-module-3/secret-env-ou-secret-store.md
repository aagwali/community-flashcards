---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

La même credential de base de données sert à quatre services, et l'audit demande qui l'a lue. Une variable d'environnement sur chaque machine suffit-elle ?

## Réponse

Non : il faut un **secret store**. C'est un service géré qui garde la credential, la rend aux appelants autorisés au moment de l'exécution et **enregistre qui a lu quoi**. Il centralise la valeur, si bien **qu'une seule rotation met à jour tous les consommateurs**, sans copies dispersées dans les fichiers de chaque service. La **variable d'environnement** injectée au moment de l'exécution convient à un secret **local et de courte durée**, pour une machine ou un run de pipeline. La confusion à éviter : croire que sortir le secret du fichier règle aussi le partage et l'audit.
