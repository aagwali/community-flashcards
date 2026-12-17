---
tags: [theme:ccdv-f, theme:versioning, type:piege, niveau:fondation, lang:python]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Choosing where a Claude workload runs and versioning what ships'
---

## Question

Laquelle de ces deux lignes pinne un snapshot, et pourquoi la règle diffère-t-elle pour Claude 4.6 et après ?

```python
model = "claude-haiku-4-5"
model = "claude-haiku-4-5-20251001"
```

## Réponse

La **seconde**. Avant 4.6, le model ID seul est un **alias** de confort qui peut résoudre vers une nouvelle version : il faut l'**ID plus un date suffix** pour pinner. À partir de **Claude 4.6**, le **model ID seul** pinne un snapshot précis. Dans les deux cas, c'est une seule chaîne, pas deux paramètres, et la convention se vérifie sur platform.claude.com au moment du build. La confusion à éviter : appliquer la règle d'une génération de modèles à l'autre.
