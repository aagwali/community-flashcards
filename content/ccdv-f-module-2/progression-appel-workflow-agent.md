---
tags: [theme:ccdv-f, theme:agents, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Une équipe démarre un nouveau projet et veut partir directement sur un agent « pour être prête à tout ». Quelle progression le cours recommande-t-il ?

## Réponse

Partir du **pattern le plus simple** qui résout le problème : **un seul appel API**, puis un **workflow**, puis un **agent**. On ne monte d'un cran que quand le pattern plus simple ne tient pas la variabilité de la tâche. Un agent apporte un surcoût de coordination, un coût de contexte plus élevé et plus de surface de panne, et son observabilité demande des outils au niveau du transcript plutôt que les logs habituels. La confusion à éviter : l'agent est le dernier cran, pas le point de départ.
