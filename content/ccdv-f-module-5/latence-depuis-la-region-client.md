---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Comparing platforms on latency, compliance, and cost so the choice survives review'
---

## Question

Tu mesures 180 ms de latence depuis ton laptop avec une requête de test, et tu valides la plateforme. Le client est en eu-west avec des payloads de 12 KB. Pourquoi ta mesure ne vaut-elle rien ?

## Réponse

La latence dépend de **où tourne la plateforme par rapport au client**. Une mesure depuis ton laptop **cache la round-trip penalty** (pénalité d'aller-retour) qui apparaît quand la charge tourne là où est le client. Le chiffre n'est juste que **mesuré depuis la région réelle du client, avec son payload réel**. La confusion à éviter : mesurer là où l'on développe au lieu de là où l'on sera utilisé.
