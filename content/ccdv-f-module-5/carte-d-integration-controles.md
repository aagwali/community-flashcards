---
tags: [theme:ccdv-f, theme:securite, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Une application enchaîne API first-party, Claude Code task et MCP server. Pour chaque composant, quelle trust boundary se trouve à son seam, et quel contrôle la fait respecter ?

## Réponse

- **API first-party** (orchestre, porte l'entrée) : la requête qui **entre depuis l'extérieur** ; contrôle : **input validation** et l'**identité** sous laquelle l'appel tourne.
- **Claude Code task** (travail agentique, fetch du contenu externe) : le **contenu fetché**, untrusted en aval ; contrôle : **le traiter comme une donnée** au seam suivant.
- **MCP server** (lit ou agit dans un système client) : **l'accès système** qu'il détient pour l'application ; contrôle : **least privilege** et **log** des accès.

On fait cette carte **avant** de connecter quoi que ce soit. La confusion à éviter : poser le même contrôle partout, alors que chaque seam a le sien.
