---
tags: [theme:ccdv-f, theme:rag, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Context engineering
---

## Question

Un corpus de référence stable avec des lookups simples, et un corpus qui change avec des questions à plusieurs étapes : quelle approche pour chacun ?

## Réponse

**Fetch once** (une requête sur un **retrieval index** construit à l'avance) pour le corpus **stable** : on peut inspecter les morceaux récupérés et tester la récupération, mais il faut construire, stocker, synchroniser et sécuriser l'index. **Search across rounds** (l'**agentic search** : le modèle cherche lui-même avec ses outils, tour après tour) pour le corpus **changeant** ou les questions multi-étapes : pas d'index ni de péremption, le modèle lit les fichiers courants, mais plus de tokens et de temps par requête et un processus moins inspectable. La confusion à éviter : search across rounds coûte plus par requête, mais c'est souvent le système **le plus simple**, puisqu'il n'y a aucun index à tenir.
