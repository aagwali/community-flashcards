---
tags: [theme:ccdv-f, theme:tool-use, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Les descriptions des outils contiennent des conditions d'exclusion du type « seulement si cet outil a déjà été appelé plus tôt dans la conversation ». Pour économiser du contexte, l'application tronque les anciens tours. Quel effet ?

## Réponse

Claude ne peut plus évaluer les conditions : elles reposent sur l'**historique complet** renvoyé à chaque requête. Tronqué, la logique d'exclusion **échoue sans bruit**, sans erreur, avec de mauvais choix d'outil. La confusion à éviter : une condition d'exclusion n'est pas un état gardé côté API, elle se lit dans l'historique.
