---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

Pendant une modernisation, l'agent reprend peu à peu les patterns legacy qu'il lit dans le code environnant au lieu des nouveaux. Quel mécanisme corrige cette dérive, et quels deux autres complètent le dispositif ?

## Réponse

**`CLAUDE.md`** porte les **conventions des patterns cibles** : l'agent les applique de façon cohérente sur tout le périmètre au lieu d'imiter le code legacy qui l'entoure. Le **plan mode** garde l'agent dans la phase d'exploration en lecture seule, le temps de relire les modifications proposées et de repérer les chemins inattendus. Les **hooks** bloquent les modifications de chemins précis pendant les phases les plus sensibles. La confusion à éviter : attendre du plan mode ou des hooks qu'ils transmettent des conventions ; c'est le rôle de `CLAUDE.md`.
