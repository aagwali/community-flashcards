---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Ton code reçoit une erreur que tu ne sais pas classer. Faut-il la retenter « au cas où » ?

## Réponse

Non : dans le doute, la traiter comme **terminal** et la lever. Une erreur classée terminal à tort **échoue bruyamment** et se corrige. Une erreur classée retriable à tort **martèle le service**, consomme le **retry budget** dont un vrai retriable aurait besoin, et cache la vraie cause derrière un mur de tentatives identiques. La confusion à éviter : croire qu'un retry de trop est sans conséquence.
