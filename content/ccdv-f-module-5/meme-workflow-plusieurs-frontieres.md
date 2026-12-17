---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Coordinating several Claude deployments with the trust boundaries holding under review'
---

## Question

« Nos trois composants font partie du même workflow et tournent dans la même infrastructure : il n'y a pas de trust boundary entre eux. » Pourquoi le cours n'est-il pas d'accord ?

## Réponse

Dans une application multi-composants, chaque composant est **son propre deployment environment** : l'API qui orchestre, la Claude Code task qui fetch du contenu externe, le MCP server qui accède au système client. Chacun a **sa propre identité, ses secrets, ses accès**, et le contenu qu'il transmet peut venir de l'extérieur. La trust boundary se définit par ce **changement d'environnement et de confiance**, pas par l'appartenance à un même workflow ou à un même serveur. La confusion à éviter : confondre « même application » et « même niveau de confiance ».
