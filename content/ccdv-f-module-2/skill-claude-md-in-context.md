---
tags: [theme:ccdv-f, theme:skills, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Trois consignes : les conventions de code standardisées par l'équipe ; une checklist de revue de sécurité qui ne sert qu'aux pull requests sensibles ; une consigne pour une exploration ponctuelle dans une seule conversation. Où mettre chacune ?

## Réponse

Les **conventions** : **`CLAUDE.md`**, chargé à chaque session sans condition, avec un surcoût fixe par session ; il convient aux standards toujours actifs. La **checklist** : une **Skill**, chargée à la demande quand la requête correspond à sa description, avec un coût faible (nom et description seulement au démarrage). L'**exploration** : des **in-context instructions**, présentes à chaque tour de la session, dont le coût croît avec sa longueur et qui ne survivent pas à sa fin. La confusion à éviter : mettre dans `CLAUDE.md` une expertise qui ne sert qu'à une partie des tâches.
