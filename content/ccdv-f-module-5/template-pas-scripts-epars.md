---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Une équipe livre son agent sous forme de quelques scripts qui tournent tous, et le range dans le dépôt partagé comme « réutilisable ». Où est le problème ?

## Réponse

Ce sont des **loose scripts**, pas un **agent template**. Les scripts tournent, donc ils ont l'air réutilisables, mais chaque valeur propre au client est enfouie dans un fichier différent. L'équipe suivante les **copie et les fait diverger** au lieu de configurer un seul asset. Le template, lui, rassemble le system prompt, les tool schemas et la loop, et sort les valeurs du domaine dans une configuration avec documented defaults. La confusion à éviter : prendre « ça tourne » pour « ça se réutilise ».
