---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Trois cas échouent dans ton eval : l'un renvoie un format invalide, l'autre une erreur factuelle sur un contenu récupéré, le dernier n'échoue que sur une entrée longue. Où chercher la correction pour chacun ?

## Réponse

- Format invalide : les **instructions de sortie** du prompt.
- Erreur factuelle sur un contenu récupéré : l'étape de **retrieval**.
- Échec seulement sur entrée longue : la **gestion du contexte**.

L'eval dit qu'un cas a échoué ; la sortie par cas en donne la **catégorie**, qui fait de l'itération suivante une correction ciblée. La confusion à éviter : demander seulement si le cas a échoué, pas pourquoi.
