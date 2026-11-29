---
tags: [theme:ccdv-f, theme:prompting, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Après cinq passes, ton prompt de classification fait plusieurs paragraphes. Les réponses dépassent 2 000 caractères et la latence a explosé, sans gain de précision. Que s'est-il passé ?

## Réponse

Un **échec d'ingénierie** : le modèle cale la longueur et le style de sa réponse sur ceux de l'entrée, donc un prompt verbeux produit des sorties verbeuses. La correction : une output constraint et deux exemples few-shot à la place des paragraphes. La confusion à éviter : le confondre avec l'échec de **diagnostic** (ajouter de la description au lieu d'une contrainte) ; le second peut survenir même quand le premier est réglé.
