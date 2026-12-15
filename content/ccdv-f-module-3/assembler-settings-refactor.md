---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Refactor local du module de paiement : aucune commande shell destructive ne doit tourner, et `.env.production` ne doit jamais être lisible. Parmi : A `defaultMode: default`, B `defaultMode: bypassPermissions`, C allow `Bash(npm run:*)` + deny `Bash(rm:*)` et `Bash(git push:*)`, D deny `Read(.env.production)`, E allow `Bash(*)` et `Edit(*)`, quelles deux pièces assembles-tu ?

## Réponse

**C et D** : ce sont les deux seules pièces qui expriment les interdits, par des deny rules qui l'emportent sur tout allow et sur le mode. B retire les prompts et les contrôles de sécurité ; E ouvre tout sans aucun deny ; A ne pose aucun interdit. La confusion à éviter : choisir un mode pour exprimer une interdiction précise, alors que c'est le rôle des **rules**. Le mode règle seulement la fréquence des prompts : l'auto-approbation des éditions vient d'`acceptEdits`, absent des pièces.

> Réponse déduite du cours : le brut ne garde pas la correction du checkpoint.
