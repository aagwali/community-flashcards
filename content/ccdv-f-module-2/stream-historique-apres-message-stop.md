---
tags: [theme:ccdv-f, theme:streaming, type:piege, niveau:fondation, lang:python]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Streaming responses
---

## Question

Ce handler marche en local. En production, un retry est rejeté avec une erreur de validation sur un `tool_use`. Où est l'erreur ?

```python
blocks = {}
stop_seen = False
with client.messages.stream(model=model, max_tokens=4096, messages=messages, tools=tools) as stream:
    for event in stream:
        if event.type == "content_block_start":
            blocks[event.index] = init_block(event)
        elif event.type == "content_block_delta":
            apply_delta(blocks[event.index], event.delta)
        elif event.type == "message_stop":
            stop_seen = True
messages.append({"role": "assistant", "content": assemble(blocks)})
```

## Réponse

`message_stop` est bien consommé, mais **`stop_seen` n'est jamais lu** : le tour s'ajoute à l'historique dès que la boucle se termine. Si le stream est coupé après l'ouverture d'un `tool_use` et avant son `content_block_stop`, la boucle s'arrête sans erreur et le handler enregistre un `tool_use` au **JSON tronqué**, que la requête suivante fait rejeter. La correction : n'ajouter le tour **qu'après `message_stop`**, sinon jeter le tour partiel et faire un retry.

```python
if stop_seen:
    messages.append({"role": "assistant", "content": assemble(blocks)})
else:
    retry_request()  # tour partiel jeté, retry depuis le dernier tour complet
```

La confusion à éviter : la fin de la boucle de lecture n'est pas la fin du message. Une branche par défaut dans la boucle n'y change rien : un stream coupé n'envoie plus d'événement, la boucle s'arrête.

> Exercice du cours : la seule ligne fautive est le `append` inconditionnel.
