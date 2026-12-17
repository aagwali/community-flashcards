---
tags: [theme:ccdv-f, theme:packaging, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Une nouvelle version de modèle sort et tu veux la passer en production derrière ton accelerator. Que fais-tu de l'Eval Suite livrée dans le package ?

## Réponse

Elle sert de **gate** au déploiement : avant que la version passe en production, on la fait tourner sur l'Eval Suite et on compare le résultat à un **pinned baseline score**. Si le score tombe sous la baseline, la version ne passe pas. La même suite prouve donc deux choses : que l'asset marche dans un nouveau contexte, et qu'il marche encore avec un nouveau modèle. La confusion à éviter : réserver l'eval à la conception et promouvoir un modèle sur sa réputation.
