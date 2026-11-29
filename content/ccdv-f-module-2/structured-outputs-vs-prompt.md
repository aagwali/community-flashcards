---
tags: [theme:ccdv-f, theme:structured-outputs, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Prompting craft
---

## Question

Ton prompt dit « Retourne uniquement du JSON » et tient sur tous tes tests. En production, une entrée imprévue renvoie un JSON mal formé. Que changer ?

## Réponse

Passer aux **structured outputs** : on donne un schéma JSON à l'API, et le **constrained decoding** n'autorise, à chaque token, que ce qui reste valide. Une réponse hors schéma ne peut pas être produite. La confusion à éviter : une consigne dans le prompt reste une demande, qui glisse sur les cas non testés ; le schéma est imposé par l'API, pas confié à la mémoire du modèle.
