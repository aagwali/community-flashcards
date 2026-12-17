---
tags: [theme:ccdv-f, theme:tests, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

La trace montre : `build_prompt(chunks)` ok, chunks placés sans leur `.content` ; `model.call` ok, réponse sans rapport avec les documents. Un collègue propose d'ajouter « Answer carefully and cite the policy » au prompt. Que faire ?

## Réponse

Corriger le **passage de relais** à l'étape 2 : extraire le `.content` de chaque chunk avant de construire le prompt, puis ajouter un **test d'integration** `retrieve()` vers `build_prompt()` sur de vrais chunks. Reformuler le prompt traite le symptôme de l'étape 3 : le modèle ne peut pas citer une politique qu'il n'a pas reçue lisiblement. La confusion à éviter : corriger l'étape où la casse se voit au lieu de celle qui l'a produite.
