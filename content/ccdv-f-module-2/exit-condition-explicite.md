---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Une boucle d'agent ne s'arrête que quand Claude renvoie `end_turn`. Qu'est-ce qui manque ?

## Réponse

Une **exit condition explicite** : un critère d'arrêt qui **ne dépend pas de la bonne volonté de Claude**, par exemple un but vérifié par le code ou un plafond d'itérations. Sans elle, l'agent continue de demander des appels d'outils au-delà de ce que la tâche exige. La confusion à éviter : `end_turn` est un signal du modèle, pas une définition de « fini ».
