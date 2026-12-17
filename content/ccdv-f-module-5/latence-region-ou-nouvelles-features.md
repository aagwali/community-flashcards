---
tags: [theme:ccdv-f, theme:deploiement, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Comparing platforms on latency, compliance, and cost so the choice survives review'
---

## Question

Sur la dimension latency, quel est le compromis entre une plateforme cloud dans la région du client et l'API first-party ?

## Réponse

La plateforme **dans la région du client** raccourcit le **round trip** et gagne sur la latence. L'**API first-party**, potentiellement plus loin, reçoit en général **les nouvelles capacités en premier**. Le compromis porte donc sur la **latence** contre le **calendrier d'accès aux features**. La confusion à éviter : croire que l'API first-party gagne partout parce qu'elle est la source.
