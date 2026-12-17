---
tags: [theme:ccdv-f, theme:requirements, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — From business requirements to functional and infrastructure requirements'
---

## Question

Pourquoi écrire un requirements record avant de choisir la plateforme de déploiement, et que doit-il contenir ?

## Réponse

Parce que la décision de plateforme sera **revue par des gens qui n'ont pas recueilli les exigences**. Un record court couvre les **comportements fonctionnels**, les **contraintes d'infrastructure** et la **réglementation d'où vient chaque contrainte**. Il permet de défendre le choix comme **découlant des exigences**, pas de l'habitude, et c'est l'entrée de la décision de déploiement. Pour un prototype jetable, sans review ni données régulées, des notes légères suffisent. La confusion à éviter : choisir la plateforme qu'on connaît, puis chercher les exigences qui la justifient.
