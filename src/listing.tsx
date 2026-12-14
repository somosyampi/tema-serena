import { Crumbs } from '@useyampi/store-components/crumbs'
import { Filters, FILTERS_ID } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { plural } from '@useyampi/store-components/lib/labels'
import { listingHref, SORTS, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Store } from '@useyampi/storefront-core/model'
import type { ReactNode } from 'react'
import { Grid } from './card'
import type { Settings } from './shared'

const ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const FILTER_LABELS = { results_one: 'Ver {count} produto', results_other: 'Ver {count} produtos' }

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((item) => `${category.slug}/${item.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function numbers(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter((number) => number >= 1 && number <= pages).sort((a, b) => a - b)
  return shown.flatMap((number, index) => (index && number - shown[index - 1] > 1 ? [null, number] : [number]))
}

function Pagination({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) {
  return (
    <nav className="pagination" aria-label="Paginação">
      {page > 1 ? (
        <a href={href(page - 1)} rel="prev" className="page-step">
          Anterior
        </a>
      ) : (
        <span />
      )}
      <ol>
        {numbers(page, pages).map((number, index) =>
          number === null ? (
            <li key={`gap-${index}`} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={number}>
              <a href={href(number)} aria-current={number === page ? 'page' : undefined} aria-label={`Página ${number}`}>
                {number}
              </a>
            </li>
          ),
        )}
      </ol>
      {page < pages ? (
        <a href={href(page + 1)} rel="next" className="page-step">
          Próxima
        </a>
      ) : (
        <span />
      )}
    </nav>
  )
}

type Props = { store: Store; listing: ListingPage; settings: Settings; globals: Settings; empty?: string; after?: ReactNode }

export function Catalog({ store, listing, settings, globals, empty, after }: Props) {
  const { state } = listing
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const href = (next: ListingState) => listingHref(listing.base, next, listing.extra)
  const sorts = ORDER.filter((sort) => settings[`sort_${sort}`])
  const top = globals.filters_style === 'top'
  const facets =
    settings.show_filters === false
      ? []
      : listing.facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const filtering = Object.values(state.filters ?? {}).flat().length
  const count = plural('{count} produto', '{count} produtos', listing.total)

  return (
    <div data-yampi-listing="" className="s s-listing" data-filters={globals.filters_style} data-align={settings.title_align}>
      <header className="listing-head">
        {settings.show_breadcrumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={listing.title} siteUrl={listing.siteUrl} />}
        <h1>{listing.title}</h1>
        {settings.show_count && <p className="note">{count}</p>}
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </a>
            {siblings.map((child) => (
              <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </a>
            ))}
          </nav>
        )}
      </header>

      {(facets.length > 0 || sorts.length > 0) && (
        <div className="toolbar">
          {facets.length > 0 && (
            <button className="button button-secondary filters-open" popoverTarget={FILTERS_ID}>
              Filtrar{filtering > 0 && ` (${filtering})`}
            </button>
          )}
          {sorts.length > 0 && (
            <details className="sort">
              <summary>
                Ordenar por <strong>{state.sort_by ? SORTS[state.sort_by] : 'Destaques'}</strong>
              </summary>
              <ul>
                {[undefined, ...sorts].map((sort) => (
                  <li key={sort ?? 'featured'}>
                    <a href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
                      {sort ? SORTS[sort] : 'Destaques'}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}

      <div className="listing-body">
        <Filters
          facets={facets}
          state={state}
          base={listing.base}
          extra={listing.extra}
          total={listing.total}
          open={top || settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
          exclusive={!top && settings.filters_exclusive}
          labels={FILTER_LABELS}
        />
        <div className="listing-results">
          {listing.products.length > 0 ? (
            <Grid products={listing.products} settings={globals} columns={settings.columns} mobile={settings.columns_mobile} eager={4} />
          ) : (
            <div className="empty">
              <p>{empty || 'Nenhum produto por aqui ainda.'}</p>
              <a href="/" className="button button-secondary">
                Voltar para o início
              </a>
            </div>
          )}
          {listing.pages > 1 && <Pagination page={state.page} pages={listing.pages} href={(page) => href({ ...state, page })} />}
        </div>
      </div>

      {settings.show_description && listing.description && state.page === 1 && <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />}
      {after}
    </div>
  )
}
