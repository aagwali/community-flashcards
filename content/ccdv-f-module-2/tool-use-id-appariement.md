---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Claude lance trois appels d'outils dans un même tour. Ton code les exécute en parallèle et renvoie les résultats dans l'ordre où ils se terminent. Comment Claude sait-il quel résultat répond à quel appel ?

## Réponse

Par le **`tool_use_id`** : chaque `tool_result` reprend exactement l'id du `tool_use` qui l'a produit. L'ordre d'arrivée n'a pas d'importance, l'id fait le lien. Un id qui ne correspond pas fait échouer la validation de la requête. La confusion à éviter : l'appariement se fait par id, pas par position.
