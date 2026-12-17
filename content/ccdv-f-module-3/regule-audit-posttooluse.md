---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Une revue de conformité demande un enregistrement de chaque tool call de l'agent, avec ses paramètres. Une instruction dans `CLAUDE.md` qui demande au modèle de journaliser ses actions suffit-elle ?

## Réponse

Non : c'est le rôle d'un **audit hook**, un **hook `PostToolUse`** qui écrit chaque tool call et ses paramètres dans un **audit store**. Le hook se déclenche de façon **déterministe à chaque appel**, quoi que décide le modèle : le log n'est pas quelque chose que le modèle peut sauter. Une instruction peut être suivie de façon inégale, ce qu'un audit ne tolère pas. La confusion à éviter : confier au modèle une garantie que seul un mécanisme déterministe peut donner.
