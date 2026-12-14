---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un agent corrige un paramètre de config hors bornes, `validate_config` passe, la boucle s'arrête proprement à la première itération. Quelques minutes plus tard, l'application du client tombe. Où était la faille ?

## Réponse

Dans l'**exit condition** et dans le **human-in-the-loop manquant**. La condition de sortie (« `validate_config` passe ») ne portait que sur la validité du fichier : elle ignorait que des systèmes en aval dépendaient de l'ancienne valeur, une limite de débit. Il manquait une branche entre « changement proposé » et « écriture appliquée » : une pause pour revue humaine **avant le premier `write_file` sur la config de production**. Les tests, en répertoire jetable, ne pouvaient pas le révéler. La confusion à éviter : la boucle a fait ce qu'on lui demandait, mais réussir selon son exit condition n'est pas réussir pour le client.
