---
tags: [theme:ccdv-f, theme:api, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 1 — How LLMs behave
---

## Question

Tu dois lancer 10 000 cas d'eval cette nuit, et servir par ailleurs des requêtes concurrentes d'utilisateurs en ligne. Quel pattern pour chacun ?

## Réponse

Les évals de la nuit vont en **Message Batches API** : personne n'attend chaque résultat, et le coût compte plus que le délai. Une boucle d'appels synchrones buterait sur les rate limits et bloquerait l'application, et le streaming n'apporte rien puisque personne ne regarde. Les utilisateurs en ligne passent par le **client async** (Promises en TypeScript, `AsyncAnthropic` en Python) : la réponse arrive en temps réel, sans bloquer l'application. Le batch ne convient jamais à un utilisateur qui attend.
