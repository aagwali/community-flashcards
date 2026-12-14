---
tags: [theme:ccdv-f, theme:caching, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un agent renvoie à chaque tour un long system prompt et trente définitions d'outils identiques. Quel levier réduit le coût, et comment l'active-t-on ?

## Réponse

Le **prompt caching** : on marque le dernier bloc à mettre en cache avec **`cache_control`** de type **`ephemeral`**, jusqu'à **quatre points d'arrêt**. La première requête écrit le préfixe, et les suivantes dont le contenu est **identique jusqu'à ce point** paient une fraction du coût. C'est la réduction de coût la plus rentable pour une session multi-tours au prompt système et aux schémas stables. La confusion à éviter : on met en cache le **traitement d'un préfixe**, pas une réponse. Un document de référence n'en profite que s'il se trouve dans ce préfixe identique, et ce qui change à chaque tour se place après le point d'arrêt.
