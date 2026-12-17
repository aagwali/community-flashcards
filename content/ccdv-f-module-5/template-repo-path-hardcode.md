---
tags: [theme:ccdv-f, theme:packaging, type:piege, niveau:fondation, lang:python]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 5 — Packaging a working build so the next engagement starts from an asset'
---

## Question

Ce template « réutilisable » a un défaut de packaging. Lequel, et comment le corriger ?

```python
def build_review_agent():
    return Agent(
        model="claude-opus-4-8",
        system_prompt=SYSTEM_PROMPT,
        tools=[read_file, run_linter],
        repo_path="/home/acme/checkout-service",  # customer repo
    )
```

## Réponse

Le `repo_path` est une valeur **propre au client**, hardcodée dans la loop. Elle devient un **parameter** de la fonction :

```python
def build_review_agent(repo_path: str, model: str = "claude-opus-4-8"):
    return Agent(
        model=model,
        system_prompt=SYSTEM_PROMPT,
        tools=[read_file, run_linter],
        repo_path=repo_path,
    )
```

Le chemin n'a **pas de default** : il n'existe aucune valeur sensée pour un autre client. Le modèle peut garder un **documented default**. La confusion à éviter : laisser une valeur client dans le code parce que le template tourne chez ce client.
