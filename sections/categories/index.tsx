import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Head, Section, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

type Tile = { id: number; name: string; href: string; cover: string | null }

export default function Categories({ settings, store }: Props) {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen: Tile[] = (settings.items as { category: CategoryValue | null; image: ImageValue | null }[]).flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ id: category.id, name: category.name, href: `/${category.slug}`, cover: cover ? https(cover) : null }]
  })
  const tiles = chosen.length ? chosen : store.categories.slice(0, 8).map((category) => ({ id: category.id, name: category.name, href: `/${category.slug}`, cover: category.category_cover ? https(category.category_cover) : null }))
  if (!tiles.length) return null

  return (
    <Section settings={settings} name="categories" data-style={settings.style}>
      <Head settings={settings} storeUrl={store.base_url} />
      <ul className="tiles" style={{ '--cols': Math.min(settings.columns, tiles.length) } as CSSProperties}>
        {tiles.map((tile, index) => (
          <li key={tile.id}>
            <a href={tile.href} className="tile">
              <span className="tile-media" data-tint={['salvia', 'areia', 'terracota', 'lavanda', 'ceu'][index % 5]}>
                {tile.cover ? <Image src={tile.cover} alt="" fill sizes="(min-width: 990px) 20vw, 40vw" /> : <Icon name={settings.icon} className="tile-icon" />}
              </span>
              <span className={settings.names || !tile.cover ? 'tile-name' : 'sr-only'}>{tile.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
