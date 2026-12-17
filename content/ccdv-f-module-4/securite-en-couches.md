---
tags: [theme:ccdv-f, theme:securite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Quelles sont les couches de défense d'un agent qui lit du contenu non fiable, et le rôle de chacune ?

## Réponse

- **Entraînement du modèle et classifiers** : réduisent la fréquence à laquelle une injection prend.
- **Contenu récupéré traité comme des données** : réduit la fréquence à laquelle une injection qui a pris est suivie d'effet.
- **Least privilege et configuration verrouillée** : bornent ce qu'une action réussie peut atteindre.
- **Hooks** : appliquent ces bornes avant l'action et les journalisent.
- **OS-level sandboxing** : tient quand un hook ou une règle manque.
- **Cadrage pour la revue régulée** : rend l'ensemble compréhensible pour qui doit le valider.

Aucune couche ne suffit seule : une défense en couches se **dégrade** au lieu de s'effondrer quand l'une d'elles est contournée. La confusion à éviter : miser sur un seul contrôle qui doit échouer fermé.
