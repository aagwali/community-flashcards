---
tags: [theme:ccdv-f, theme:evals, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Defining done before you ship: evals and a calibrated judge'
---

## Question

Avant d'écrire le code d'une fonctionnalité de production, tu rédiges son **design document**. Quelles sont les quatre décisions qu'il doit poser, et que devient chacune ensuite ?

## Réponse

1. **Success criteria** : ce que la fonctionnalité doit produire, assez précis pour être noté. Ils deviennent les cas de l'**eval**.
2. **Failure handling** : les erreurs à survivre, chacune **retriable** ou **terminal**, et ce que reçoit l'utilisateur. Elles deviennent les chemins d'erreur.
3. **Cost and latency budget** : plafond par requête, plafond mensuel, latency target et reliability floor. Ils deviennent le budget instrumenté.
4. **Trust boundary** : les entrées non fiables et le plus petit ensemble d'actions nécessaires. Elle devient le hook qui fait respecter le least privilege.

La confusion à éviter : écrire le document après coup, pour justifier ce que le modèle a produit.
