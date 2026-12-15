---
tags: [theme:ccdv-f, theme:memoire, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un agent conversationnel de longue durée injecte au début de chaque session un résumé des sessions précédentes. Un client se plaint qu'il a oublié le numéro de contrat donné la semaine dernière. D'où vient la perte ?

## Réponse

Du **summarized memory** : la version condensée coûte moins de tokens que l'historique complet, mais l'étape de résumé **perd le détail** que le résumé n'a pas gardé. L'agent ne voit que ce que le **prompt du summarizer** a choisi de conserver. Il faut un summarizer **bien spécifié**, qui nomme l'état critique pour la tâche ; sinon cet état tombe à chaque compression. La confusion à éviter : un résumé fidèle au sens n'est pas un résumé qui garde les identifiants.
