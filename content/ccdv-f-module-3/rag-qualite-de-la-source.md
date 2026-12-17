---
tags: [theme:ccdv-f, theme:rag, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server'
---

## Question

Une base de connaissances passe de 200 à 5 000 documents, et le coût par question reste stable. Mais une question sur la politique de remboursement reçoit une réponse fausse : le bon fichier s'appelle `notes_final_v3.pdf`. Qu'est-ce que ça dit des deux propriétés du retrieval ?

## Réponse

**Il passe à l'échelle** : le modèle ne reçoit que la tranche pertinente, donc la requête ne grossit pas avec la source. **Il ne vaut que ce qu'il trouve** : si la récupération manque le document, le modèle ne le voit jamais. Un nom vague se retrouve mal ; « Q3 refund policy, updated August 2024 » se retrouve bien, et regrouper les fichiers liés aide aussi. Ça vaut pour le RAG classique (index construit à l'avance) comme pour l'agentic search (recherche au moment du besoin). La confusion à éviter : chercher la panne dans le modèle alors qu'elle est dans l'organisation de la source.
