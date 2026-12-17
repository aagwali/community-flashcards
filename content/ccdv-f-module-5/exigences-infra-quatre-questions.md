---
tags: [theme:ccdv-f, theme:requirements, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — From business requirements to functional and infrastructure requirements'
---

## Question

Le business problem ne dit presque rien des contraintes de déploiement. Comment obtiens-tu les infrastructure requirements, et lesquelles décident le plus souvent de la plateforme ?

## Réponse

On les **dérive** en posant les questions que le business problem implique. Quatre décident le plus souvent de la plateforme : **latency** (à quelle vitesse, mesurée chez l'utilisateur ?), **scale** (combien de requêtes, quel pic ?), **residency** (où les données doivent-elles être traitées, sous quelle réglementation ?), **identity** (qui agit, avec quels credentials, qu'est-ce qui doit être auditable ?). Elles se capturent **au début**, avant qu'une plateforme soit choisie pour d'autres raisons. La confusion à éviter : attendre que le client énonce ces contraintes ; il ne le fait presque jamais.
