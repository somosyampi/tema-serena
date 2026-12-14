import { Popular } from '@useyampi/store-components/popular'
import { Catalog } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function SearchMain({ settings, store, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && <Popular title={settings.popular_title} terms={terms ?? []} />

  if (model.page === 'search-empty')
    return (
      <div className="s s-listing">
        <header className="listing-head">
          <h1>Busca</h1>
          <p className="note">{settings.short_text}</p>
        </header>
        {popular}
      </div>
    )
  if (model.page !== 'listing') return null

  return <Catalog store={store} listing={{ ...model.listing, title: fill(settings.title) || model.listing.title }} settings={settings} globals={model.settings} empty={fill(settings.empty_text)} after={model.listing.total ? null : popular} />
}
