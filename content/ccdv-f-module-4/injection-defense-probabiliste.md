---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Un collègue défend l'activation de la web search : « Claude a des protections intégrées contre la prompt injection. » Est-ce suffisant ?

## Réponse

Non. Anthropic **entraîne** le modèle à reconnaître et refuser les instructions injectées et fait tourner des **classifiers** sur le contenu non fiable qui entre dans le contexte. Cela élève la barre, mais ces défenses sont **probabilistes** : Anthropic dit explicitement qu'aucun agent qui lit du contenu non fiable n'est totalement immunisé. L'application doit donc défendre la frontière elle-même, sur les **actions** que l'agent peut faire. La confusion à éviter : prendre une défense qui réduit la fréquence pour une garantie.
