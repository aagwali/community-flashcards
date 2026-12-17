---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Un pipeline de CI utilise l'Agent SDK pour interroger une API interne sous un compte de service. Un collègue propose OAuth, « plus sûr qu'une clé ». Quel mécanisme d'authentification retenir ?

## Réponse

Une **API key** passée par une **variable d'environnement**, injectée comme **secret par le runner de CI** au moment de l'exécution, jamais écrite dans le code ni dans un fichier de configuration commité. La clé identifie le **service account**. OAuth sert les **services distants à identité utilisateur** : il suppose une personne qui se connecte dans un navigateur et approuve l'accès, ce qu'un pipeline n'a pas. La confusion à éviter : choisir le mécanisme sur sa réputation plutôt que sur l'identité au nom de laquelle le modèle agit.
