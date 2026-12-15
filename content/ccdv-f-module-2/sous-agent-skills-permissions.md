---
tags: [theme:ccdv-f, theme:skills, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un parent délègue à un subagent une tâche qui dépend d'une Skill chargée dans sa session. Le subagent ignore la Skill, mais garde les restrictions de permission du parent. Pourquoi, et que faire ?

## Réponse

Un subagent démarre avec un **contexte propre** : ni l'historique ni les **Skills** du parent ne passent. En revanche, il **hérite du contexte de permissions** du parent : le périmètre de permission n'est pas remis à zéro à la délégation. Si le subagent a besoin d'une Skill, on la **liste explicitement dans sa configuration**, à la conception. La confusion à éviter : croire que ce que le parent sait passe à l'enfant ; seul ce qu'il a le droit de faire passe.
