import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CategoryValue, ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Head, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Intentions({ settings, store }: Props) {
  const items = settings.items as Settings[]
  if (!items.length) return null

  return (
    <Section settings={settings} name="intentions" data-style={settings.style}>
      <Head settings={settings} storeUrl={store.base_url} />
      <ul className="intentions" style={{ '--cols': Math.min(settings.columns, items.length) } as CSSProperties}>
        {items.map((item, index) => {
          const category = item.category as CategoryValue | null
          const image = item.image as ImageValue | null

          return (
            <li key={index} data-tint={item.tint}>
              <Link href={category ? `/${category.slug}` : toRoute(item.link || '/', store.base_url)} className="intention">
                <span className="intention-art">
                  {image ? <Image src={image.url} alt="" fill sizes="(min-width: 990px) 28vw, 70vw" /> : <Icon name={item.icon} className="intention-icon" />}
                </span>
                <span className="intention-title">{item.title || category?.name}</span>
                {item.text && <span className="intention-text">{item.text}</span>}
                <span className="link-arrow">{item.cta || 'Ver produtos'}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
