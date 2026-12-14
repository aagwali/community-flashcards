---
tags: [theme:ccdv-f, theme:mcp, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Tu dois intégrer GitHub (dépôts, PR, issues, projets) à une application Claude. Un serveur MCP GitHub bien maintenu existe. Écrire les schémas toi-même ?

## Réponse

Non : on se connecte au **serveur MCP**. Le client envoie un `ListToolsRequest`, reçoit la liste des outils et la passe à Claude, qui choisit par la description comme pour des outils écrits à la main. Le serveur porte les définitions et l'exécution. On écrit à la main quand aucun serveur ne couvre le besoin ou qu'il faut maîtriser la qualité des descriptions ; on combine les deux pour avoir la couverture du serveur et la précision sur les outils qu'on utilise vraiment. La confusion à éviter : MCP ne change pas la boucle, seulement qui écrit et possède les outils.
