---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un agent dispose de `read_file`, `draft_reply` et `send_email`. Où placer un human-in-the-loop, et quelle question permet de le décider ?

## Réponse

Avant **`send_email`**, un appel destructif ou irréversible : une écriture, une suppression, un envoi. La question qui décide : **« quel est le pire résultat si cette étape tourne sans contrôle humain ? »** Les deux autres points d'insertion sont **après une étape de planification** (risque moyen : un mauvais plan donne un mauvais résultat même si chaque étape s'exécute bien) et **sur une sortie inattendue** (erreur, résultat vide, valeur hors bornes). La confusion à éviter : placer le contrôle là où l'agent se trompe souvent plutôt que là où l'erreur coûte le plus.
