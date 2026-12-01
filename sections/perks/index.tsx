import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Head, Section, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Section settings={settings} name="perks" data-layout={settings.layout} data-align={settings.align} data-icons={settings.icon_style}>
      <Head settings={settings} storeUrl={store.base_url} />
      <ul className="perks" style={{ '--cols': Math.min(settings.columns, items.length), '--perk-icon': settings.icon_color ?? undefined } as CSSProperties}>
        {items.map((item, index) => (
          <li key={index}>
            <span className="perk-icon">
              <Icon name={item.icon} />
            </span>
            <span className="perk-body">
              {item.title && <strong>{item.title}</strong>}
              {item.text && <span className="perk-text">{item.text}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
