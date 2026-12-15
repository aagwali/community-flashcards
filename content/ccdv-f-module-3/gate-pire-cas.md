---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Trois actions de l'agent : (1) corriger le formatage dans le working directory, (2) écrire hors du working directory, (3) lancer une commande shell destructive. Lesquelles reçoivent un human gate, et quelle question le décide ?

## Réponse

La question : **quel est le pire résultat si l'action tourne sans qu'une personne la vérifie ?** (1) est peu coûteuse et réversible : pas de gate, c'est le cas qu'`acceptEdits` couvre. (2) et (3) sont difficiles à défaire ou touchent un chemin sensible : **gate avant exécution**, par un deny qui l'impose de façon déterministe, ou par default / plan qui gardent le prompt. La confusion à éviter : exiger une approbation pour tout, ce qui ralentit sans apporter d'oversight utile.
