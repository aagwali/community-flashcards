---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Tool use and schema design
---

## Question

Une application connecte cinq serveurs MCP « au cas où ». Une bonne part de la fenêtre de contexte est consommée avant le premier message. Pourquoi, et que faire ?

## Réponse

Un serveur MCP ajoute **ses définitions d'outils au contexte même quand elles ne servent pas**. On n'enregistre que les serveurs qu'on utilise, et on vérifie le coût face à la limite de la fenêtre. Avec le MCP Connector de l'API, `mcp_toolset` règle le coût : **`defer_loading`** charge une définition seulement quand le modèle en a besoin, **`enabled`** n'expose que les outils voulus, dans `default_config` ou par outil dans `configs`. La confusion à éviter : un outil inutilisé n'est pas gratuit.
