---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Un agent récupère du contenu web non fiable et écrit dans un seul chemin protégé, sous une identité limitée. Quels sont les quatre contrôles de sa configuration minimale ?

## Réponse

1. Un **hook `PreToolUse`** qui refuse toute écriture hors du chemin permis, avant l'exécution.
2. Des **deny rules** explicites sur les chemins sensibles (`/etc`, `/secrets`, `~/.aws`).
3. Le **secret** lu dans une variable d'environnement, jamais dans une configuration commitée.
4. Une ligne d'**audit log** pour chaque action privilégiée.

Une consigne du system prompt n'en fait pas partie. La confusion à éviter : ajouter une instruction « n'obéis pas aux pages » en guise de contrôle.
