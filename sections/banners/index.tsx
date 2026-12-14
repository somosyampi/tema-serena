import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, exampleBanner, Section, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null

  return (
    <Section settings={settings} name="banners" data-count={banners.length} data-mosaic={(settings.mosaic && banners.length === 3) || undefined} data-flip={settings.flip || undefined}>
      <div className="banner-grid">
        {banners.map((banner) => (
          <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={banners.length > 1 ? '(min-width: 700px) 50vw, 100vw' : '100vw'} />
        ))}
      </div>
    </Section>
  )
}
