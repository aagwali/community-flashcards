---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Ton client régulé a un accord de Zero Data Retention avec Anthropic. Tu choisis le modèle le plus récent et le plus capable. Que vérifier au cadrage ?

## Réponse

Que **ce modèle** soit **éligible ZDR** : l'éligibilité varie selon le **modèle** et la **plateforme**, et n'est pas garantie pour chaque modèle, même sous un accord existant ; les modèles récents ou plus capables peuvent ne pas l'avoir encore. On vérifie au Anthropic Trust Center, et sur Bedrock, Vertex AI ou Microsoft Foundry la rétention de chaque plateforme. Si la ZDR est exigée, elle peut **contraindre le choix du modèle ou de la plateforme**. La confusion à éviter : croire qu'un accord ZDR couvre automatiquement tout nouveau modèle.
