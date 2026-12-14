import type { Banner } from '@useyampi/store-components/lib/home'
import { Action, Art, exampleBanner, Media, Section, Slider, Title, type Props } from '../../src/shared'

export default function Hero({ id, settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners

  if (settings.layout === 'art') {
    const shown = banners.length || !preview ? banners : [exampleBanner(-1)]
    if (!shown.length) return null
    return (
      <Section settings={settings} name="hero" data-layout="art">
        <Slider id={`s${id}`} label="Destaques" slides={shown.map((banner, index) => ({ key: banner.id, content: <Art banner={banner} storeUrl={store.base_url} sizes="100vw" priority={index === 0} /> }))} />
      </Section>
    )
  }

  const [first, second] = banners
  const overlay = settings.layout === 'overlay'

  return (
    <Section settings={settings} name="hero" data-layout={overlay ? 'overlay' : 'split'} data-flip={settings.flip || undefined} data-align={settings.align} data-height={settings.height}>
      <div className="hero-media">
        <Media banner={first} sizes={overlay ? '100vw' : '(min-width: 990px) 46vw, 92vw'} icon={settings.icon} priority wide={overlay} alt="" />
        {!overlay && second && (
          <span className="hero-bubble">
            <Media banner={second} sizes="(min-width: 990px) 200px, 120px" alt="" />
          </span>
        )}
      </div>
      <div className="hero-text">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} />
        {settings.text && <p className="hero-lead">{settings.text}</p>}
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
