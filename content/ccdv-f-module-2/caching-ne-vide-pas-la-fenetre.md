---
tags: [theme:ccdv-f, theme:memoire, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un agent garde tout son état in-context, et l'équipe active le prompt caching sur l'historique. Elle en conclut qu'elle peut laisser grandir les sessions sans limite. Que lui manque-t-il ?

## Réponse

Le **prompt caching** baisse le **coût** des tokens d'un préfixe identique, et un historique qui grandit par ajout s'y prête bien. Mais les tokens en cache **occupent toujours la context window** : une session qui grandit finit par atteindre la limite, cache ou pas. Pour l'occupation, il faut la compaction, un autre memory scope (external storage, summarized memory), ou les deux. La confusion à éviter : le caching réduit la facture, pas la taille du contexte.
