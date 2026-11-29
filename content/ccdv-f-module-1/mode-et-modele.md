---
tags: [theme:ccdv-f, theme:prompting, theme:modeles, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Un petit modèle échoue à respecter la structure de sortie, alors qu'un gros y arrive en zero-shot. Faut-il forcément passer au gros modèle ?

## Réponse

Non. Quelques exemples peuvent suffire à faire réussir le **modèle moins cher**. Le mode de prompting et le choix du modèle se décident ensemble : on essaie le modèle le plus simple et le moins d'exemples qui passent l'**eval**, puis on ajoute de la capacité ou des exemples seulement là où l'eval le demande.
