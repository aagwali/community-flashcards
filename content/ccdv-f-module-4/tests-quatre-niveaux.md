---
tags: [theme:ccdv-f, theme:tests, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - 'Anthropic, CCDV-F module 4 — Testing and tracing'
---

## Question

Quels sont les quatre niveaux de test d'un système à base de Claude, et ce que chacun ne peut pas attraper ?

## Réponse

| Niveau      | Ce qu'il isole                                                         | Ce qu'il ne peut pas attraper                    |
| ----------- | ---------------------------------------------------------------------- | ------------------------------------------------ |
| Unit        | Une fonction seule (parser, tool wrapper)                              | Comment les composants s'emboîtent               |
| Functional  | Un appel à Claude qui rend la forme attendue pour une entrée           | Les défaillances du système autour de cet appel  |
| Integration | Le passage de relais entre deux composants (retrieval vers model call) | Le comportement qui n'émerge que de bout en bout |
| End-to-end  | Tout le flux, comme un utilisateur                                     | L'endroit exact de la casse                      |

La confusion à éviter : multiplier les tests d'un même niveau au lieu de couvrir le niveau où vit la défaillance.
