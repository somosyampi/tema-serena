import type { Banner } from '@useyampi/store-components/lib/home'
import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Media, Section, Title, type Props } from '../../src/shared'

export default function ImageText({ settings, store }: Props) {
  const banner = (settings.banners as Banner[])[0]

  return (
    <Section settings={settings} name="image-text" data-flip={settings.flip || undefined} data-media={settings.media_size}>
      <div className="it-media">
        <Media banner={banner} sizes="(min-width: 990px) 50vw, 92vw" icon={settings.icon} alt="" />
      </div>
      <div className="it-text">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        {settings.text?.length > 0 && <RichText value={settings.text} />}
        <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
      </div>
    </Section>
  )
}
