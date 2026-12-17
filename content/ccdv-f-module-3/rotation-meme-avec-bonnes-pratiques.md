---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Une équipe garde ses credentials hors des fichiers de configuration, dans un secret store. Elle en conclut qu'une rotation planifiée est inutile, puisque rien ne fuit par le dépôt. A-t-elle raison ?

## Réponse

Non. La **séparation** (la valeur hors du fichier) et le **bon emplacement** (variable d'environnement ou secret store) ferment la fuite par le dépôt, pas toutes les fuites : log, poste compromis, runner de CI, copier-coller. Le cours demande de roter **selon un calendrier et immédiatement après toute exposition suspectée**. Ces deux pratiques **rendent la rotation possible et peu coûteuse** ; elles ne la remplacent pas. La confusion à éviter : lire « la rotation ne rétablit que si les deux premières pratiques sont tenues » comme « tenir les deux premières dispense de roter ».
