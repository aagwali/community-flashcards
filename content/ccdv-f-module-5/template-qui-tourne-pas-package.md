---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Sous deadline, une équipe a mis dans le code le repository path, le nom du modèle, les review thresholds et des fragments de prompt du client. Le template tourne et l'engagement se clôt. Quels signes auraient dû alerter avant que la deuxième équipe doive tout réécrire ?

## Réponse

L'**absence de trois choses** : pas de **parameters** là où vont les valeurs propres au client, pas de **documentation** des assumptions (quelles valeurs sont propres au client, lesquelles sont load-bearing), pas d'**eval bundled** pour prouver que l'asset marche dans un autre contexte. Hardcoder sous deadline était raisonnable ; l'erreur est de ne jamais y être revenu. La confusion à éviter : **un template qui tourne n'est pas un template packaged for reuse**, ce sont deux états de fin différents, et le premier ne signale pas qu'il manque le second.
