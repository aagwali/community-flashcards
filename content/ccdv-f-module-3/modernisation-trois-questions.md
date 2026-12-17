---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

Avant une migration à grande échelle sur une codebase legacy mal connue, quelles trois questions de cadrage poser avant d'ouvrir la session ?

## Réponse

**Le blast radius** : quels systèmes dépendent du code modifié, et qu'est-ce qui casse en aval si une modification est fausse ? **L'audit** : un hook `PostToolUse` journalise-t-il chaque tool call, et ce log convient-il à qui doit relire ce que l'agent a touché ? **L'approbation** : qui valide chaque phase avant la suivante ? Le plan mode impose la frontière entre exploration et exécution, mais la décision d'approuver reste à définir et documenter avant le début. Ces questions valent pour **toute tâche agentique à haut risque**. La confusion à éviter : croire que le plan mode décide à ta place qui approuve.
