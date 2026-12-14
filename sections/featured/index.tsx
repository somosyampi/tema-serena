import type { Banner } from '@useyampi/store-components/lib/home'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Grid } from '../../src/card'
import { Action, Head, Hint, Media, Section, type Props } from '../../src/shared'

export default function Featured({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  const banner = (settings.banners as Banner[])[0]
  if (!products.length && !preview) return null

  return (
    <Section settings={settings} name="featured" data-flip={settings.flip || undefined} data-media={banner ? '' : undefined}>
      {banner && (
        <div className="featured-media">
          <Media banner={banner} sizes="(min-width: 990px) 40vw, 92vw" alt="" />
        </div>
      )}
      <div className="featured-body">
        <Head settings={settings} storeUrl={store.base_url} link={<Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} secondary />} />
        {products.length ? (
          <Grid products={products} settings={model.settings} columns={banner ? Math.min(settings.columns, 2) : settings.columns} mobile={2} sizes={banner ? '(min-width: 990px) 22vw, 48vw' : undefined} />
        ) : (
          <Hint>Escolha os produtos em destaque.</Hint>
        )}
      </div>
    </Section>
  )
}
