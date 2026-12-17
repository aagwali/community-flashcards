---
tags: [theme:ccdv-f, theme:modeles, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Model selection in production'
---

## Question

La plupart de tes requêtes sont simples, mais certains types de tâche demandent plus de capacité. Faut-il tout passer sur le modèle le plus capable ?

## Réponse

Non : un **modèle par défaut** équilibré (Sonnet) pour l'essentiel du trafic, et un **override** vers un modèle plus grand ou plus petit selon un **signal peu coûteux** lu dans la requête : type de tâche, longueur de l'entrée, classification de difficulté. On ne paie le modèle capable que sur les requêtes qui en ont besoin, et chaque bascule est validée par l'eval. Si toutes les requêtes ont la même forme, on **fixe un seul modèle** sans router. La confusion à éviter : régler toute l'application sur son cas le plus difficile.
