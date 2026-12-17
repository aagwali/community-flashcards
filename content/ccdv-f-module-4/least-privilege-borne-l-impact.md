---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Supposons qu'une injection passe l'entraînement du modèle et les classifiers, et que l'agent décide d'agir. Qu'est-ce qui détermine la gravité du résultat ?

## Réponse

Ce que l'**identité** de l'agent a le droit de faire : le **least privilege**. Une identité qui peut écrire partout et lire tous les secrets fait de l'injection un **incident** ; une identité limitée à un répertoire de sortie et à son input en fait une **action refusée et une ligne de log**. C'est un principe de conception, pas un réglage : c'est le contrôle qui tient quand tous les autres ont échoué. La confusion à éviter : croire qu'on peut empêcher tout détournement ; on peut en borner le blast radius.
