---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

Un client du secteur de la santé demande où ses données sont traitées. Quelle combinaison lui donne une réponse vérifiable ?

## Réponse

Deux pièces ensemble : un **serveur configuré avec un endpoint HTTP dans une région précise**, et un **déploiement de plateforme qui fixe le traitement dans cette région**. Le relecteur de conformité peut alors vérifier où vont les données. C'est pourquoi le choix d'infrastructure et de plateforme compte au moment de l'audit, pas seulement à la construction. La confusion à éviter : ne régler que l'un des deux ; un serveur régional devant une plateforme qui traite ailleurs ne répond pas à la question.
