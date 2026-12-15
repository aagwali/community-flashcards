---
tags: [theme:ccdv-f, theme:multimodal, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Multimodal and batch ingestion
---

## Question

Un prompt « Décris cette image » appliqué à des photos d'entrepôt rend des descriptions superficielles qui confondent les cartons empilés. Que corriger ?

## Réponse

Les techniques de prompting du texte valent pour les images et les PDF : sans structure cible, la sortie reste superficielle. Les images ajoutent des ambiguïtés que le texte n'a pas : **objets qui se chevauchent**, **profondeur et relations spatiales**, **occlusion partielle**. Le prompt nomme comment traiter chacune, par exemple « si des objets se chevauchent, décris-les séparément et signale le chevauchement ». La confusion à éviter : reformuler la demande ne remplace ni la structure de sortie ni la règle par type d'ambiguïté.
