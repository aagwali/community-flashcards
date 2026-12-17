---
tags: [theme:ccdv-f, theme:versioning, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Ton application, déployée avec `model="opus"`, lève un matin `KeyError "summary"` dans le parser, alors que personne n'a touché au code. Le rollback échoue. Que s'est-il passé, et qu'aurait-il fallu faire ?

## Réponse

L'**alias** a avancé vers une nouvelle version : la forme de sortie a changé, le parser a cassé. Un alias est une **cible mouvante**, il peut aussi résoudre vers des versions différentes selon la plateforme ; un **pinned full model ID** est un **snapshot fixe**. Aucune version pinnée précédente n'avait été gardée, donc rien vers quoi revenir. Il fallait **pinner** le full model ID, **garder la version précédente** pour qu'une régression soit un rollback et pas un hotfix, et **faire passer la nouvelle version par l'eval** avant de la promouvoir. La confusion à éviter : réparer le parser en laissant le déploiement non pinné.
