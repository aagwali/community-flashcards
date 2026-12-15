---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Une équipe a un deny sur `Edit(.env*)` dans `managed-settings.json`. Un développeur, gêné, ajoute `allow: ["Edit(.env*)"]` dans son `.claude/settings.local.json` et passe en `bypassPermissions`. L'agent peut-il éditer les fichiers `.env` ?

## Réponse

Non. Le niveau **enterprise** (`managed-settings.json`, posé par les administrateurs) **ne peut être surchargé ni par l'utilisateur ni par les fichiers du projet**, et son deny s'applique **même quand un bypass mode est actif**. C'est le contrôle de gouvernance le plus durable. La confusion à éviter : croire que le mode ou un fichier local suffit à lever une règle d'organisation.
