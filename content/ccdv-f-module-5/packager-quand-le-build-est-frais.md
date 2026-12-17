---
tags: [theme:ccdv-f, theme:packaging, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Ton build marche et le prochain engagement similaire n'est prévu que dans six mois. Pourquoi packager maintenant plutôt qu'au moment où on en aura besoin ?

## Réponse

Parce que la connaissance de **ce qui est propre au client** est la plus chère à reconstruire **après le départ** de ceux qui l'avaient. Tant que le build est frais, on sait pourquoi telle valeur a été hardcodée et laquelle est load-bearing ; dans six mois, il faudra relire tout le fichier pour le deviner. Le packaging ajoute du vrai temps au premier build, mais il transforme une livraison en asset que l'engagement suivant configure en quelques heures. La confusion à éviter : reporter le packaging au moment de la réutilisation, quand il coûte le plus.
