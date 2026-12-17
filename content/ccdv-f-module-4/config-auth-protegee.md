---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

L'identité de ton agent est limitée à un seul chemin d'écriture. Mais l'agent peut modifier le fichier qui définit son rôle. Où est le problème ?

## Réponse

**Tout ce qui peut modifier la configuration d'auth de l'agent agit, de fait, avec son identité** : il peut élargir ses permissions et retirer le contrôle qui borne le blast radius. Modifier le rôle de l'agent est une **action privilégiée**, à protéger comme les secrets eux-mêmes. En entreprise, c'est la **managed configuration** qui empêche un développeur d'élargir les permissions sur sa machine. La confusion à éviter : protéger le secret et laisser ouverte la configuration qui décide de son usage.
