---
tags: [theme:ccdv-f, theme:skills, type:principe, niveau:fondation, lang:agnostique]
status: draft
author: adrien
sources:
  - Anthropic, CCDV-F module 2 — Agent memory
---

## Question

Une équipe a écrit une Skill de revue de migrations SQL, mais Claude ne la charge jamais quand on lui demande de relire une migration. Que regarder en premier, et pourquoi ?

## Réponse

Sa **description**. Une Skill est un fichier **`SKILL.md`** dans un répertoire identifié, avec un frontmatter (**`name`**, **`description`**) puis les instructions. Au démarrage, seuls le nom et la description de chaque Skill entrent dans le contexte ; Claude les compare à la requête et ne charge les instructions complètes **que sur correspondance**. La description est donc le **critère de matching**. La confusion à éviter : une Skill n'est pas résidente dans chaque conversation, elle attend sur disque qu'une requête la réclame.
