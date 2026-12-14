import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Grid } from '../../src/card'
import { EXAMPLE_IMAGE, Head, Hint, Section, type Props } from '../../src/shared'

export default function Shelf({ settings, store, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null

  if (!collection?.products.length)
    return (
      preview && (
        <Section settings={settings} name="shelf">
          <Head settings={{ ...settings, title: settings.title || 'Vitrine de coleção' }} storeUrl={store.base_url} />
          <ul className="grid" style={{ '--cols': settings.columns } as CSSProperties}>
            {[1, 2, 3, 4].map((id) => (
              <li key={id} className="card">
                <span className="card-media">
                  <img className="example" src={EXAMPLE_IMAGE} alt="" />
                </span>
                <span className="card-body">
                  <span className="card-link">Produto da coleção</span>
                </span>
              </li>
            ))}
          </ul>
          <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
        </Section>
      )
    )

  return (
    <Section settings={settings} name="shelf">
      <Head
        settings={{ ...settings, title: settings.title || collection.name }}
        storeUrl={store.base_url}
        link={
          settings.link_label && (
            <a href={`/${collection.slug}/l`} className="link-arrow">
              {settings.link_label}
            </a>
          )
        }
      />
      <Grid products={collection.products} settings={model.settings} columns={settings.columns} mobile={settings.columns_mobile} carousel={settings.layout === 'carousel'} />
    </Section>
  )
}
