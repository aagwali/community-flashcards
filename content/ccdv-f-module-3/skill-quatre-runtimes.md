---
tags: [theme:ccdv-f, theme:skills, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Packaging a workflow as a plugin: skills, custom commands and marketplace install'
---

## Question

La même Skill `review-checklist` doit servir à quatre endroits : le terminal Claude Code, un service qui appelle la Messages API, un job headless sous Agent SDK, et un agent hébergé par Anthropic qu'on rappelle par son agent ID. Que configurer pour chacun ?

## Réponse

**Claude Code** : `SKILL.md` dans `.claude/skills`, avec une description qui correspond aux demandes de revue. **Messages API** : les beta headers code-execution et skills, et des étapes qui ne dépendent d'aucun fichier ni tool local. **Agent SDK** : `settingSources` réglé explicitement pour charger les Skills du projet. **Managed Agents** : la Skill listée dans la définition de l'agent (ressource API), le beta header `managed-agents-2026-04-01`, et des étapes indépendantes des fichiers locaux, puisqu'elle tourne dans la sandbox d'Anthropic. La confusion à éviter : croire que le fichier change d'un runtime à l'autre ; c'est le chargement et l'exécution qui changent.
