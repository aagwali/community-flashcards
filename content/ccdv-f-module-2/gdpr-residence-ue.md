---
tags: [theme:ccdv-f, theme:agents, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent construction
---

## Question

Un client européen exige que les données restent dans l'UE. L'équipe appelle l'API Anthropic en direct, sans préciser de région. Que corriger ?

## Réponse

La contrainte **GDPR / data residency** choisit l'endpoint **avant** tout choix de prompt ou d'outil. L'API Anthropic en direct **n'offre pas, à ce jour, de data residency UE** : on passe par une route cloud, **Bedrock** ou **Vertex**, avec la **région fixée dans la configuration du client** sur une juridiction couverte. La confusion à éviter : laisser le client sur un endpoint global par défaut, qui peut servir la requête hors de la zone autorisée.
