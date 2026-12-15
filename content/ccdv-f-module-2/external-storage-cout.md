---
tags: [theme:ccdv-f, theme:memoire, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Un agent doit partager son état entre plusieurs instances et entre utilisateurs. Quel memory scope, et que coûte-t-il ?

## Réponse

L'**external storage** : l'état est écrit dans une base et relu au démarrage de la session ou à la demande. Il ne perd rien côté persistance, et c'est le seul scope qui fait passer l'état d'une session, d'un utilisateur ou d'une instance d'agent à l'autre. Le coût : une **latence de récupération** à chaque appel à la base, et la **logique de lecture et d'écriture** à construire et à maintenir. La confusion à éviter : ce scope n'est pas gratuit parce qu'il ne gonfle pas le contexte ; son coût passe en latence et en complexité.
