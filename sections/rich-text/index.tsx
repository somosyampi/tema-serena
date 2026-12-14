import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Section, Title, type Props } from '../../src/shared'

export default function RichTextSection({ settings, store }: Props) {
  if (!settings.title && !settings.eyebrow && !settings.text?.length && !settings.cta_label && !settings.cta2_label) return null

  return (
    <Section settings={settings} name="rich-text" data-align={settings.align} data-width={settings.width}>
      <div className="rt">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        {settings.text?.length > 0 && <RichText value={settings.text} />}
        {(settings.cta_label || settings.cta2_label) && (
          <div className="actions">
            <Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
            <Action label={settings.cta2_label} link={settings.cta2_link} storeUrl={store.base_url} secondary />
          </div>
        )}
      </div>
    </Section>
  )
}
