---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Keeping cost, latency, and reliability in budget across agents'
---

## Question

Une fonctionnalité face à l'utilisateur met deux secondes à générer sa réponse. Le streaming réduira-t-il ce temps ?

## Réponse

Non, pas le temps total de génération : il change la **latence perçue**. Le premier token arrive dès qu'il est prêt, par exemple en 300 ms, et une réponse qui commence à s'afficher paraît plus rapide qu'un bloc livré après deux secondes, même si la génération dure autant. C'est le levier des requêtes où un utilisateur attend. La confusion à éviter : présenter le streaming comme une réduction de coût ou de temps de calcul.
