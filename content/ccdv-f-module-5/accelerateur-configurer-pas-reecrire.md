---
tags: [theme:ccdv-f, theme:packaging, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

À chaque nouveau client, ton équipe reconstruit le même agent : loop, MCP server, eval. Que propose le cours pour que l'engagement suivant parte d'un asset ?

## Réponse

Un **accelerator** : le build qui marche, **packaged for reuse**. On sépare le **reusable core** du code propre à l'engagement, et on expose chaque valeur propre au client comme un **parameter** avec un **documented default**. L'engagement suivant **configure** l'asset au lieu de le réécrire. La confusion à éviter : croire que « réutilisable » veut dire « copiable » ; une copie qu'on modifie à la main diverge, un asset qu'on configure reste un seul asset.
