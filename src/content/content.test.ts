import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { slugify } from '../domain/card'
import { parseCardFile, parseDeckManifest } from './parse'
import { serializeCard } from './serialize'

/**
 * La validation du contenu est une suite de tests, pas un script à part : une
 * carte mal formée casse la CI comme n'importe quelle régression, et l'auteur
 * de la Pull Request lit un message d'erreur qui le situe dans SON fichier.
 */

const CONTENT_ROOT = fileURLToPath(new URL('../../content', import.meta.url))

interface CardFile {
  readonly deckSlug: string
  readonly slug: string
  readonly path: string
  readonly raw: string
}

const deckSlugs = readdirSync(CONTENT_ROOT).filter((entry) =>
  statSync(join(CONTENT_ROOT, entry)).isDirectory(),
)

const cardFiles: CardFile[] = deckSlugs.flatMap((deckSlug) =>
  readdirSync(join(CONTENT_ROOT, deckSlug))
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      deckSlug,
      slug: file.slice(0, -'.md'.length),
      path: `content/${deckSlug}/${file}`,
      raw: readFileSync(join(CONTENT_ROOT, deckSlug, file), 'utf8'),
    })),
)

/**
 * Chaque règle est un seul test, quel que soit le nombre de decks et de cartes :
 * la suite garde une taille fixe, et un échec liste chaque fichier fautif avec
 * son erreur.
 */
function problems<T extends { readonly path: string }>(
  items: readonly T[],
  check: (item: T) => readonly string[],
): string[] {
  return items.flatMap((item) => check(item).map((error) => `${item.path} : ${error}`))
}

const decks = deckSlugs.map((deckSlug) => ({ deckSlug, path: `content/${deckSlug}` }))

describe('arborescence', () => {
  it('contient au moins un deck', () => {
    expect(deckSlugs.length).toBeGreaterThan(0)
  })

  it('nomme chaque deck en kebab-case', () => {
    expect(
      problems(decks, ({ deckSlug }) => (deckSlug === slugify(deckSlug) ? [] : ['nom hors kebab-case'])),
    ).toEqual([])
  })

  it('donne à chaque deck un deck.yml valide', () => {
    expect(
      problems(decks, ({ deckSlug }) => {
        const parsed = parseDeckManifest(readFileSync(join(CONTENT_ROOT, deckSlug, 'deck.yml'), 'utf8'))
        return parsed.ok ? [] : parsed.errors
      }),
    ).toEqual([])
  })

  it('met au moins une carte dans chaque deck', () => {
    expect(
      problems(decks, ({ deckSlug }) =>
        cardFiles.some((card) => card.deckSlug === deckSlug) ? [] : ['aucune carte'],
      ),
    ).toEqual([])
  })
})

describe('cartes', () => {
  it('trouve des cartes à valider', () => {
    expect(cardFiles.length).toBeGreaterThan(0)
  })

  it('respecte le format pour chaque carte', () => {
    expect(
      problems(cardFiles, (card) => {
        const parsed = parseCardFile(card.raw, card.deckSlug, card.slug)
        return parsed.ok ? [] : parsed.errors
      }),
    ).toEqual([])
  })

  it('nomme chaque fichier de carte en kebab-case', () => {
    expect(
      problems(cardFiles, (card) =>
        card.slug === slugify(card.slug) ? [] : ['nom de fichier hors kebab-case'],
      ),
    ).toEqual([])
  })

  it('fait survivre chaque carte à un aller-retour de sérialisation', () => {
    expect(
      problems(cardFiles, (card) => {
        const parsed = parseCardFile(card.raw, card.deckSlug, card.slug)
        if (!parsed.ok) return []
        const round = parseCardFile(serializeCard(parsed.value), card.deckSlug, card.slug)
        return round.ok && isDeepStrictEqual(round.value, parsed.value) ? [] : ['change après sérialisation']
      }),
    ).toEqual([])
  })
})
