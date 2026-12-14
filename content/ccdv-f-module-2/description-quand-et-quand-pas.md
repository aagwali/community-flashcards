---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Deux outils, `search_knowledge_base` et `get_cached_result`, ont tous deux la description « Use this to find information ». Claude se trompe souvent d'outil sur les entrées ambiguës. Que corriger ?

## Réponse

La **description**, en deux parties : **quand utiliser l'outil et quand ne pas l'utiliser**. Ajouter à chacun une **condition d'exclusion** (« ne pas utiliser si une recherche précédente couvre déjà la question » ; « seulement si `search_knowledge_base` a été appelé pour la même requête ») donne à Claude une règle de décision. Un mauvais choix systématique se corrige dans le schéma. La confusion à éviter : des noms distincts ne suffisent pas, Claude pèse surtout la description.
