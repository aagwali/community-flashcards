---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization'
---

## Question

Une intégration MCP authentifiée par OAuth a passé tous les tests en staging. En production, chaque connexion échoue avec un _redirect URI mismatch_. Que faut-il corriger, et que vérifier avant ?

## Réponse

Les **redirect URIs OAuth sont enregistrées par hôte** : l'application n'avait été enregistrée que pour l'hôte de staging, et le fournisseur refuse celui de production. Il faut **ajouter le redirect URI de production à l'enregistrement de l'application OAuth**. Avant, vérifier si le client exige des **enregistrements d'application séparés par environnement**, ce que la plupart des clients enterprise imposent. Puis inscrire cette étape dans la **checklist de déploiement**. La confusion à éviter : chercher un défaut de code, alors qu'il s'agit d'une étape de configuration propre à chaque hôte.
