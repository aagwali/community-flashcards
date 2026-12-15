---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Durable project context with CLAUDE.md, rules files, hooks and subagents
---

## Question

Un `CLAUDE.md` de 847 lignes contient, ligne 347, « Do not modify files in /legacy/tokens/ ». Pendant un refactor, l'agent édite `/legacy/tokens/store.ts` puis s'excuse : la règle était bien chargée. Quelle est la cause, et comment corriger ?

## Réponse

La **dilution** : 846 autres lignes réduisent le poids de la seule instruction qui comptait. Plus le fichier est gros, plus chaque règle pèse peu dans le contexte. Correction : un audit qui ne garde que les règles critiques pour la session. Le journal des décisions et les notes archivées vont dans un document de référence lu à la demande, les règles propres à un chemin dans un rules file. La règle qu'on ne peut pas se permettre de diluer devient un **hook**. La confusion à éviter : traiter `CLAUDE.md` comme un journal qu'on allonge.
