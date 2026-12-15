---
tags: [theme:ccdv-f, theme:memoire, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Une équipe hésite : tout garder dans la conversation, ou ne rien écrire nulle part pour rester simple. Quels sont les deux échecs possibles du choix de memory scope ?

## Réponse

Ils tirent en sens opposé. **Trop d'état in-context** gonfle chaque appel API : le modèle relit toute la conversation à chaque tour, et la facture croît avec la longueur de la session. **Trop peu d'état en stockage persistant** prive l'agent de mémoire d'une session à l'autre : ce qui n'est pas écrit disparaît à la fin de la conversation. Le **memory scope** décide de ce que l'agent sait au début de la session suivante, et de ce que coûte de le porter. La confusion à éviter : il n'y a pas de scope « le plus sûr », seulement celui qui correspond à la forme de la tâche.
