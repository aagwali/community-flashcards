---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Pour rendre son agent de code review réutilisable, une équipe veut le généraliser en template « pour n'importe quel agent », avec une Eval Suite générique. Qu'en dis-tu ?

## Réponse

Un accelerator package **un agent précis** pour d'autres clients : ce qui varie, ce sont les **valeurs du client** (dépôt, modèle, thresholds, fragments de prompt), pas le **métier** de l'agent. C'est pour cela que l'Eval Suite a une **partie fixe** : l'agent fait toujours le même travail, des diffs en entrée et une rubric qui note des reviews ; seuls les thresholds et les dataset paths se paramètrent. Un template pour n'importe quel agent serait un framework, et aucune Eval Suite ne pourrait prouver qu'il marche. La confusion à éviter : confondre réutilisable par d'autres clients et générique pour d'autres usages.
