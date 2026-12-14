---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Claude renvoie dans un même tour un bloc `text` (« Je vais vérifier le solde ») et un bloc `tool_use`. Pour alléger l'historique, ton code ne garde que le `tool_use`. Où est le problème ?

## Réponse

Le code doit **conserver tout le tableau `content`** du tour, bloc `text` compris, en l'ajoutant à l'historique. Retirer le `text` **corrompt le contexte** dont Claude dépend pour les tours suivants. La confusion à éviter : le `text` qui accompagne un appel d'outil n'est pas du bavardage jetable.
