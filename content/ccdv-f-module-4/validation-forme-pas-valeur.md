---
tags: [theme:ccdv-f, theme:evals, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Une extraction de champs passe toutes ses validations (texte non vide, date présente, date bien formée). Sur « commandé le 3 mars, reçu le 12 avril », elle extrait le 12 avril comme date de commande. Qu'est-ce qui manquait ?

## Réponse

Un **cas noté** : la **validation confirme la forme d'une valeur, pas qu'elle est la bonne**. Personne n'avait défini le comportement attendu pour un message à deux dates, et les essais manuels n'utilisaient que des messages à une date. C'est le **prompt** qui corrige la sortie ; l'**eval** détecte l'échec, documente le comportement attendu et garde contre la régression. Pour trouver ces entrées avant un client, on demande au modèle d'**énumérer les cas limites** (deux dates, aucune date, « mardi prochain »), puis on en fait des cas avec une sortie attendue vérifiée par un humain. La confusion à éviter : prendre une validation de format pour une eval.
