---
tags: [theme:ccdv-f, theme:prompting, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Ton prompt demande à Claude de déboguer du code à l'aide d'une documentation fournie, et Claude confond les deux. Que fais-tu ?

## Réponse

Tu enveloppes chaque contenu dans une **balise XML descriptive**, par exemple `<my_code>` et `<docs>` : la frontière devient sans ambiguïté. Les balises servent aussi à séparer les exemples few-shot de l'instruction. La confusion à éviter : il n'existe pas de noms de balises officiels ; des noms accordés au contenu marchent le mieux.
