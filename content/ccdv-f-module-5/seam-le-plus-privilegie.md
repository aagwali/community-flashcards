---
tags: [theme:ccdv-f, theme:securite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Deux composants de ton application sont scopés au plus juste, le troisième a un accès large « pour être tranquille ». Quel est le niveau de confinement de l'application ?

## Réponse

Celui de **son seam le plus privilégié**. Le **least privilege** s'applique à **l'application entière** : chaque composant agit sous une identité, et un seul composant scopé trop large devient le point faible, même si tous les autres sont bien scopés. On scope chaque composant au moindre privilège que **son rôle dans le workflow** demande ; c'est ce qui empêche un composant manipulé (steered) d'aller au-delà de sa tâche. La confusion à éviter : juger le confinement sur la moyenne des composants plutôt que sur le pire.
