---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

« Le code est lisible, il se documente tout seul. » Pourquoi le cours refuse-t-il cet argument pour un accelerator ?

## Réponse

Le code décrit le **comportement**. La documentation couvre ce qu'un futur builder ne peut **pas déduire** du source de façon fiable : les **environment assumptions**, les **expected inputs**, les **handled failure modes**, et l'**eval qui définit « ça marche »**. Sans elle, l'équipe suivante traite l'asset comme une boîte noire et le reconstruit. La confusion à éviter : documenter le quoi, que le code dit déjà, au lieu des hypothèses, qu'il ne dit pas.
