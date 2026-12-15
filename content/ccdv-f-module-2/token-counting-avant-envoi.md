---
tags: [theme:ccdv-f, theme:contexte, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un agent tombe de temps en temps sur une erreur de validation parce que sa requête dépasse la context window. Un collègue répond : « `count_tokens`, c'est pour les cas rares en fin de fenêtre, inutile ici. » Que lui répondre ?

## Réponse

Il prend **le même corps qu'un appel messages** et renvoie le nombre de tokens **sans exécuter d'inférence**. En développement, il vérifie le budget face aux **vrais résultats d'outils** ; en production, il **bloque une requête qui dépasserait la fenêtre** avant qu'elle n'échoue. La confusion à éviter : ce n'est pas un outil de fin de fenêtre, c'est une mesure faite **avant** l'envoi.
