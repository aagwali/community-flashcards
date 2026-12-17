---
tags: [theme:ccdv-f, theme:securite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Quelle différence entre un jailbreak et une prompt injection, et leur défense diffère-t-elle ?

## Réponse

Un **jailbreak** cherche à faire ignorer au modèle ses propres contraintes de sécurité ; il arrive en général par un prompt utilisateur forgé. Une **prompt injection** cherche à détourner les instructions de **ton application** ; elle arrive par le contenu lu. Les cibles diffèrent, mais la défense a la même forme, en couches : valider et contraindre ce qui atteint le modèle, et **limiter ce qu'il peut faire** en conséquence. La confusion à éviter : ne défendre que le prompt ; un modèle détourné reste libre de nuire si ses actions ne sont pas bornées.
