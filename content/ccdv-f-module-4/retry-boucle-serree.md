---
tags: [theme:ccdv-f, theme:erreurs, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Surviving production failure: tool errors'
---

## Question

Corrige ce code, qui doit retenter les échecs transitoires :

```python
def call_with_retry(make_call, max_attempts=5):
    for attempt in range(max_attempts):
        try:
            return make_call()
        except Exception:
            time.sleep(0)
    raise RetryBudgetExhausted()
```

## Réponse

`time.sleep(0)` retente **immédiatement** : chaque tentative compte contre le même rate limit et l'aggrave. En plus, `except Exception` retente tout, y compris les terminaux. Version corrigée : classer l'erreur et **lever tout de suite un terminal** ; pour un retriable, attendre `retry-after` s'il est présent, sinon un **exponential backoff avec jitter** ; garder le plafond de tentatives, puis lever une erreur propre. La confusion à éviter : croire qu'un retry immédiat est un retry prudent.
