---
tags: [theme:ccdv-f, theme:extended-thinking, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Extended Thinking
---

## Question

Dans une boucle d'outils, ton code reçoit un bloc `redacted_thinking` au contenu chiffré et illisible. Peux-tu le filtrer avant de renvoyer l'historique ?

## Réponse

Non. Les **redacted thinking blocks** suivent la même règle que les thinking blocks : ils reviennent à l'API **intacts** au tour suivant. Leur contenu n'est pas fait pour être lu, mais il doit être rendu. La confusion à éviter : illisible ne veut pas dire inutile pour l'API.
