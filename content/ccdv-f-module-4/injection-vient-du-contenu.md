---
tags: [theme:ccdv-f, theme:securite, type:piege, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Securing the integration against untrusted input and a regulated review'
---

## Question

Ton agent résume des pages web et peut écrire dans un fichier. Tes utilisateurs sont tous internes, donc tu ne valides pas les pages récupérées. L'agent écrit un fichier que personne n'a demandé. D'où vient l'ordre ?

## Réponse

De la **page récupérée** : une ligne en bas de page lui demandait d'ignorer ses instructions et d'écrire ailleurs. C'est une **prompt injection** : le modèle lit tout son contexte comme un seul flux de tokens, sans frontière entre tes instructions et le contenu récupéré. Faire confiance à l'utilisateur ne sert à rien : l'instruction hostile arrive par le **contenu**. Correction en deux temps : traiter le contenu récupéré comme des **données** et placer un **hook** devant le tool d'écriture, qui refuse une action déclenchée par une entrée non fiable. La confusion à éviter : chercher la menace dans l'utilisateur plutôt que dans ce que l'agent lit.
