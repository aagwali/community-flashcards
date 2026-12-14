---
tags: [theme:ccdv-f, theme:tool-use, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
  - Anthropic, CCDV-F module 2 — Tool use and schema design (Watch Out)
---

## Question

Deux outils font presque la même chose. Pour que Claude les distingue, leurs descriptions s'allongent à chaque itération. Que faire ?

## Réponse

Les **fusionner en un seul outil avec un paramètre de type**, par exemple `find_information` avec `source: "session" | "docs"`. Claude ne départage plus deux descriptions concurrentes : il remplit une valeur d'enum, décrite à côté des autres dans le schéma, et le code aiguille dessus. Chaque outil ajouté élargit la surface sur laquelle Claude raisonne ; les conditions d'exclusion ne paient que si les outils sous-jacents sont vraiment distincts. La confusion à éviter : une description plus longue n'est pas toujours la solution, elle peut noyer les conditions de déclenchement.
