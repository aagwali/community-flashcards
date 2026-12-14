---
tags: [theme:ccdv-f, theme:tool-use, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

L'outil appelé par Claude lève une exception (service indisponible). Que renvoie ton code ?

## Réponse

Un **`tool_result`** avec le même `tool_use_id`, le message d'erreur comme contenu, et **`is_error: true`**. Claude reçoit l'échec et peut réagir (réessayer, changer d'outil, l'expliquer). Ne rien renvoyer laisse un `tool_use` sans réponse et fait échouer la requête suivante. La confusion à éviter : un outil en échec répond quand même.
