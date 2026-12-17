---
tags: [theme:ccdv-f, theme:deploiement, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Un client exige que ses données soient traitées dans l'UE. Ton équipe répond qu'elle a activé le Zero Data Retention. Le client est-il couvert ?

## Réponse

Non. La **data residency** dit **où** les données sont **traitées** : elle dépend de la plateforme et de son routage régional. Le **Zero Data Retention** dit si les données sont **conservées** après la requête : c'est une politique de rétention, éligible selon le modèle et la fonctionnalité. Une requête peut ne rien conserver et être traitée hors de l'UE. La confusion à éviter : confondre où les données passent et combien de temps elles restent.
