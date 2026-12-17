---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

Trois composants passent chacun leurs tests. Tu les branches : API, puis Claude Code task, puis MCP server. « Chaque partie est vérifiée, l'ensemble est sûr. » Pourquoi ce raisonnement est-il faux ?

## Réponse

Un composant **trusted in isolation** ne rend pas **le seam qui en sort** digne de confiance. Ses tests ne disent rien de ce qui traverse le seam : un composant qui passe ses tests **n'a aucun contrôle au niveau du seam**. La boundary existe dans le flux de données ; si personne ne la marque, aucun contrôle ne la vérifie. On marque **chaque** seam comme une boundary, avec un contrôle explicite, quel que soit le comportement de chaque composant seul. La confusion à éviter : additionner des composants sûrs en croyant obtenir une application sûre.
