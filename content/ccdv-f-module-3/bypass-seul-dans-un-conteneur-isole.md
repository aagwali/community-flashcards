---
tags: [theme:ccdv-f, theme:claude-code, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 3 — Claude Code agent loop, permission modes, settings and human gate
---

## Question

Dans quel seul contexte `bypassPermissions` est-il approprié, et que se passe-t-il quand même si l'agent émet `rm -rf ~` ?

## Réponse

Uniquement dans un **conteneur ou une VM isolés et jetables**, jamais sur un poste de développeur contre du code vivant. Le bypass auto-approuve tous les appels sans contrôle de sécurité ; seules les suppressions catastrophiques comme `rm -rf /` et `rm -rf ~` déclenchent encore un prompt de dernier recours. La confusion à éviter : croire que ce prompt unique suffit à protéger un poste de travail.
