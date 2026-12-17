---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Une trace de connexion MCP montre : `401 Unauthorized`, puis « Reading credential from: /home/jenkins/.config/mcp-credentials.json », un nouvel essai en 401 et l'échec après trois tentatives. Fix A : roter la clé et mettre la nouvelle valeur dans ce fichier. Fix B : roter la clé rejetée, la sortir du fichier et l'injecter comme variable d'environnement depuis la configuration du runner de CI, la configuration MCP référençant la variable. Fix C : passer à OAuth. Lequel retenir ?

## Réponse

**Le fix B.** Il traite à la fois la **clé rejetée**, par la rotation, et la **cause**, une credential stockée dans un fichier sur le runner, en la remplaçant par une variable d'environnement injectée au moment de l'exécution. Le fix A rétablit la connexion mais garde la credential dans un fichier, qui se copie et se partage. Le fix C ne convient pas : un job Jenkins agit sous une **identité de service**, sans utilisateur pour se connecter dans un navigateur. La confusion à éviter : s'arrêter au fix qui rétablit la connexion sans corriger l'emplacement du secret.
