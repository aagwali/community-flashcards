---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Claude doit trouver l'id d'un client, puis lire ses commandes avec cet id. Il émet les deux appels dans le même tour, et le second part avec un id inventé. Que s'est-il passé, et comment corriger ?

## Réponse

Les modèles actuels **parallélisent par défaut** les appels qu'ils jugent indépendants. Quand la sortie d'un outil nourrit le suivant, la dépendance se modélise en **tours séparés**, pour que le premier résultat existe avant de construire le second appel. `disable_parallel_tool_use` force un appel par tour si besoin. À l'inverse, des sous-tâches indépendantes peuvent partir en plusieurs `tool_use` dans un tour, exécutés en parallèle par le code. La confusion à éviter : le séquentiel n'est pas le comportement par défaut.
