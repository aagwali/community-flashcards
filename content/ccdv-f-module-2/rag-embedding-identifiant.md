---
tags: [theme:ccdv-f, theme:rag, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Une requête cite un identifiant exact (un code d'erreur) mais la recherche ne remonte pas le bon morceau. Pourquoi, et quelle parade ?

## Réponse

La correspondance par embedding est une **recherche de similarité sémantique** : elle remonte ce qui est **proche en sens**, et un résultat sémantiquement plus proche peut passer devant celui qui contient le terme exact. D'où une **recherche lexicale menée en parallèle**. La confusion à éviter : proche en sens ne veut pas dire qui contient le terme.
