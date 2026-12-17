---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Ton hook `PreToolUse` bloque toute écriture hors du répertoire permis. Un agent détourné ouvre une connexion réseau vers un endpoint inconnu. Qu'est-ce qui l'arrête ?

## Réponse

Pas le hook : il ne couvre que ce qu'il vérifie explicitement (`write_file`), comme les rôles de least privilege. Le contrôle résiduel est l'**OS-level sandboxing** : **filesystem isolation** limitée au répertoire de travail et **network isolation** limitée à une liste d'endpoints permis. Appliquée par le **système d'exploitation** et non par la logique applicative, elle tient même quand un hook manque, est mal configuré ou contourné. Elle se configure dans les settings de Claude Code ; c'est le premier contrôle que demandent les relecteurs sécurité. La confusion à éviter : croire qu'avoir des hooks suffit à avoir une frontière défendable.
