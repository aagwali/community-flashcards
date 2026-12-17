---
tags: [theme:ccdv-f, theme:mcp, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - "Anthropic, CCDV-F module 3 — Building and configuring an MCP server: transport, scope and the GitHub server"
---

## Question

Via le MCP Connector de l'API, tu veux que le modèle ne voie même pas les tools d'administration d'un serveur, et que les tools restants passent une revue avant de tourner. Quels deux contrôles, et lequel fait quoi ?

## Réponse

Le flag **`enabled`** par tool dans `mcp_toolset` décide **si le modèle voit le tool** : contrôle de **coût en contexte et de périmètre**. Une **permission rule** décide **si un tool exposé peut tourner** : contrôle de **gouvernance**. On les combine souvent : `enabled` retire les tools d'administration, les rules encadrent le reste. Vérifier la syntaxe exacte et le beta header du connector dans la documentation. La confusion à éviter : croire qu'un tool interdit par une rule ne coûte plus de contexte.
