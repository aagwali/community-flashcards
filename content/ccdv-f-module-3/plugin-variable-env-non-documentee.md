---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install'
---

## Question

Une Skill de plugin lit `DEPLOY_TOKEN`, que l'auteur a défini dans son profil shell sans le mentionner dans le README. Pourquoi cette panne coûte-t-elle plus cher qu'un chemin absolu, et comment l'éviter ?

## Réponse

Un chemin absolu se voit en lisant le `SKILL.md`. Une variable d'environnement, **rien dans le package ne l'annonce** : la Skill tourne jusqu'à l'étape qui en a besoin, puis échoue en cours de route (dans le cours, trois personnes pendant deux heures). On **documente chaque variable requise et on la valide à l'install**, pour qu'un manque apparaisse tout de suite, et on **teste l'install sur une machine propre** avant de distribuer. La confusion à éviter : croire que la machine de build représente celle de l'équipe.
