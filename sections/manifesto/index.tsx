import { Icon } from '../../src/icons'
import { Action, lines, Section, Title, type Props } from '../../src/shared'

export default function Manifesto({ settings, store }: Props) {
  if (!lines(settings.quote).length) return null

  return (
    <Section settings={settings} name="manifesto" data-align={settings.align} data-size={settings.size}>
      <figure className="manifesto">
        <Icon name={settings.icon} className="manifesto-mark" />
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <blockquote>
          <Title as="p" text={settings.quote} />
        </blockquote>
        {settings.author && <figcaption>{settings.author}</figcaption>}
        <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} secondary />
      </figure>
    </Section>
  )
}
