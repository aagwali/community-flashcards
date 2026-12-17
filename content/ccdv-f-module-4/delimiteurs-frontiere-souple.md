---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Tu entoures le contenu récupéré de balises et demandes au modèle de traiter tout ce qu'elles contiennent comme des données. La prompt injection est-elle réglée ?

## Réponse

Non : cela **réduit** le risque, mais reste une **soft boundary**. Le contenu non fiable peut imiter tes délimiteurs ou plaider de façon convaincante qu'il est une exception. Le texte ne porte aucun marqueur structurel de confiance. La frontière fiable n'est pas dans la formulation du prompt, mais dans **ce que l'agent a le droit de faire** à cause de ce texte : least privilege, hooks, sandbox. La confusion à éviter : défendre la formulation au lieu de défendre l'action.
