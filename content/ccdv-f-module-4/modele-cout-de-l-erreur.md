---
tags: [theme:ccdv-f, theme:modeles, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Model selection in production'
---

## Question

Passer une tâche de Sonnet à Haiku économise quelques dollars par jour, et l'eval montre une légère baisse de qualité. Ces erreurs déclenchent des corrections manuelles en aval. Le changement est-il rentable ?

## Réponse

Pas forcément : le **coût d'une erreur** entre dans le calcul. Économiser quelques dollars n'est pas un bon échange si la baisse de qualité introduit des erreurs au coût aval important. À l'inverse, un modèle d'un niveau supérieur peut être **plus rapide et moins cher** sur une requête s'il conclut en **moins de tokens**. Il n'y a pas de bon choix global, seulement le bon choix pour une tâche à un niveau de qualité. La confusion à éviter : comparer les modèles sur le seul prix par token.
