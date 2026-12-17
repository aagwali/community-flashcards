---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Enterprise integration: authentication, secrets, compliance and code modernization"
---

## Question

Une API key apparaît peut-être dans un log de CI consulté par plusieurs équipes. Un collègue propose de vérifier d'abord dans les logs d'accès si elle a été utilisée. Que faire ?

## Réponse

**La roter tout de suite.** La rotation est la **seule réponse** à une exposition, même suspectée : une clé exposée ne redevient jamais secrète, il faut en émettre une nouvelle. Si la clé est lue depuis une variable d'environnement ou un secret store, la rotation **ne touche pas au code**, qui référence la valeur par son nom. Une valeur écrite en clair dans du code commité, elle, ne se rote pas proprement : l'ancienne reste dans l'historique et chaque consommateur codé en dur casse. La confusion à éviter : attendre la preuve d'un usage frauduleux pour agir.
