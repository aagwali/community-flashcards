---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Un client te demande une migration de données ponctuelle, dans un domaine qu'aucun autre client ne partage. Faut-il la livrer comme accelerator ?

## Réponse

Non. Pour un **one-off** qu'aucun client ne réutilisera, le **packaging overhead** ne vaut pas le coût : on livre le build et on passe à la suite. Le packaging se paie au premier build (séparer le générique du spécifique, documenter les hypothèses) et ne se rembourse qu'à la réutilisation. La confusion à éviter : packager par principe, sans réutilisation en vue.
