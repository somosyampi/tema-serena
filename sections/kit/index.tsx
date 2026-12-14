import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { Icon } from '../../src/icons'
import { Hint, lines, Media, Section, Title, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Kit({ settings, store, preview }: Props) {
  const product = settings.product as CardProduct | null
  if (!product && !preview) return null
  const banner = (settings.banners as Banner[])[0]
  const photo = product?.images.data[0]
  const items = lines(settings.items)

  return (
    <Section settings={settings} name="kit" data-flip={settings.flip || undefined}>
      <div className="kit-media">
        {banner || !photo ? (
          <Media banner={banner} sizes="(min-width: 990px) 44vw, 92vw" icon="presente" alt="" />
        ) : (
          <span className="media media-product">
            <Image src={photo.url} alt="" fill sizes="(min-width: 990px) 44vw, 92vw" />
          </span>
        )}
        {settings.badge && <span className="kit-badge">{settings.badge}</span>}
      </div>
      <div className="kit-text">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        {settings.text && <p className="s-text">{settings.text}</p>}
        {items.length > 0 && (
          <ul className="kit-items">
            {items.map((item) => (
              <li key={item}>
                <Icon name="folha" />
                {item}
              </li>
            ))}
          </ul>
        )}
        {product && (
          <div className="kit-price">
            <Price prices={product.prices.data} />
            {settings.price_note && <p className="note">{settings.price_note}</p>}
          </div>
        )}
        {!product && <Hint>Escolha o produto do kit: o preço e o link do botão vêm dele.</Hint>}
        {settings.cta_label && (
          <Link href={product ? `/${product.slug}/p` : toRoute(settings.cta_link || '/', store.base_url)} className="button">
            {settings.cta_label}
          </Link>
        )}
      </div>
    </Section>
  )
}
