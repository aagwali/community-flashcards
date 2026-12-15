---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Dans l'incident du script de nettoyage, Claude aurait émis directement des `rm` sur les fichiers de `/src/` au lieu de lancer le script. En `acceptEdits`, y aurait-il eu un prompt ?

## Réponse

Non. `acceptEdits` **auto-approuve les commandes filesystem courantes (`mkdir`, `touch`, `rm`, `rmdir`, `mv`, `cp`, `sed`) sur des chemins du working directory** ; seul `default` aurait demandé. Les autres commandes shell restent sous prompt : dans l'incident, c'est **l'invocation du script** qui aurait déclenché le prompt, pas les `rm` qu'il contient. La confusion à éviter : croire qu'`acceptEdits` ne couvre que des modifications de contenu et laisse les suppressions sous prompt.
