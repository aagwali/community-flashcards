---
tags: [theme:ccdv-f, theme:prompting, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Ta sortie est propre sur toutes tes entrées de test, mais casse sur un ticket inhabituel. Faut-il une cinquième technique ?

## Réponse

Non. Le prompt couvre le cas nominal et n'a aucune règle pour la variante. On **nomme la variante dans la contrainte**, ou on ajoute un **exemple qui la couvre**. La confusion à éviter : les quatre techniques restent system prompt, balises XML, few-shot et output constraints ; cet échec se corrige avec deux d'entre elles.
