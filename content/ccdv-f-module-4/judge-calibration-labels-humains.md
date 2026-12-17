---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Ton LLM-as-judge rend des scores réguliers et bien argumentés. Comment savoir s'ils valent quelque chose, et que faire s'ils ne valent rien ?

## Réponse

Le **calibrer** : faire noter au judge des cas déjà **labellisés par un humain**, et mesurer leur **taux d'accord**. Un judge en désaccord avec l'humain une fois sur deux produit un chiffre qui a l'air rigoureux et n'apporte rien. Si l'accord est faible, on corrige la **rubric** : préciser ce que veut dire chaque score, ajouter un exemple de bonne et de mauvaise réponse, puis mesurer de nouveau. La confusion à éviter : prendre un score régulier pour un score fiable.
