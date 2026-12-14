---
tags: [theme:ccdv-f, theme:extended-thinking, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Extended Thinking
---

## Question

Dans une boucle d'outils avec thinking actif, ton code retire les thinking blocks de l'historique pour économiser du contexte. La requête suivante est rejetée. Pourquoi, et que faire ?

## Réponse

**Règle du carry-back** : chaque thinking block reçu revient à l'API **tel quel** au tour suivant, dans le message assistant qui le contenait. Le bloc porte une **signature** que l'API vérifie : modifié, résumé ou supprimé, il ne correspond plus et la requête est rejetée. Si le contexte accumulé pose problème, la réponse est le **context engineering**. La confusion à éviter : c'est une contrainte structurelle de l'API, pas un choix de prompting.
