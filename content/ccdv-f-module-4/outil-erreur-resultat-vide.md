---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Un tool de recherche attrape ses propres exceptions et renvoie un résultat vide en cas d'échec. L'agent produit des réponses assurées mais fausses. Quel est le lien ?

## Réponse

Le modèle traite le **résultat vide comme une donnée valide** (« rien trouvé ») et raisonne dessus. L'erreur doit revenir à Claude dans le `tool_result`, avec **`is_error: true`** et le message d'échec : il peut alors essayer autrement, demander une précision ou s'arrêter. Une défaillance visible se rattrape bien plus facilement qu'une réponse assurée bâtie sur des données manquantes. La confusion à éviter : croire qu'avaler l'erreur protège l'agent.
