---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Un serveur MCP local, en stdio, lit les fichiers du projet. Un coéquipier demande quel token configurer pour le sécuriser. Que lui répondre ?

## Réponse

Aucun : un serveur local en **stdio** n'a **pas d'authentification réseau**. La frontière de sécurité est le **modèle de permissions du file system**, et la couche de gouvernance est une **deny rule** dans les settings, qui interdit les chemins à ne pas toucher. Pour la verrouiller pour toute l'organisation, la deny rule va dans les **enterprise managed settings**. La confusion à éviter : chercher une credential là où la protection passe par les permissions.
