import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, exampleBanner, Head, Section, type Props } from '../../src/shared'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const per = settings.per_view as number

  return (
    <Section settings={settings} name="carousel" data-ratio={settings.ratio}>
      <Head settings={settings} storeUrl={store.base_url} />
      <ul className="reel" role="region" aria-label={(settings.title || 'Galeria de imagens').replaceAll('*', '')} tabIndex={0} style={{ '--per': per } as CSSProperties}>
        {banners.map((banner) => (
          <li key={banner.id}>
            <figure>
              <Art banner={banner} storeUrl={store.base_url} sizes={`(min-width: 990px) ${Math.round(90 / per)}vw, 80vw`} />
              {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
