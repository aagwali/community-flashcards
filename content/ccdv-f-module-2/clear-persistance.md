---
tags: [theme:ccdv-f, theme:contexte, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Une tâche s'achève et la suivante est sans rapport ; l'ancien contexte ne ferait que biaiser Claude. Quelle stratégie, et quelle précaution ?

## Réponse

Le **clearing** : une conversation vide, `/clear` dans Claude Code ou une **nouvelle session** dans l'API. Rien ne passe d'une session à l'autre, donc ce que Claude doit retenir doit être **posé dans un support persistant**, comme un fichier `CLAUDE.md`. La confusion à éviter : `/clear` n'est pas `/compact`, il ne garde aucun résumé.
