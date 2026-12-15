---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Quatre besoins : vérifier les variables d'environnement avant que l'agent commence ; injecter du contexte avant que le modèle traite ta demande ; notifier à la fin de chaque réponse ; router vers Slack les demandes de permission. Quel événement pour chacun ?

## Réponse

**`SessionStart`** (au démarrage ou à la reprise d'une session) ; **`UserPromptSubmit`** (à l'envoi du prompt, avant que le modèle le traite) ; **`Stop`** (quand le modèle finit de répondre) ; **`Notification`** (quand Claude Code a besoin d'une permission ou est inactif depuis 60 secondes). La confusion à éviter : `Stop` marque la fin d'une réponse, `SessionEnd` la fin de la session.
