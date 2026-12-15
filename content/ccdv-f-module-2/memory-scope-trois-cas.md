---
tags: [theme:ccdv-f, theme:memoire, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Trois agents : un agent de support qui suit le même utilisateur en check-ins quotidiens pendant deux semaines ; un formateur de documents qui reçoit un fichier, le transforme et s'arrête ; un assistant de code utilisé pendant une session de plusieurs heures qui ne reprendra pas. Quel memory scope pour chacun ?

## Réponse

Le **support** : **external storage**, l'état est écrit en base en fin de session et relu au début de la suivante. Le **formateur** : **no persistent memory (stateless)**, chaque job est indépendant. L'**assistant de code** : **in-context memory**, la session tient dans la context window et rien ne doit survivre à un redémarrage. La confusion à éviter : une session longue n'appelle pas forcément du stockage externe ; c'est le besoin de **reprendre plus tard** qui le demande.
