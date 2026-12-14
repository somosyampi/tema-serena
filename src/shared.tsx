import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { Icon } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export const lines = (text: string | null | undefined) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

export function Accent({ text }: { text: string }) {
  return text.split(/(\*[^*\n]+\*)/).map((part, index) => (index % 2 ? <em key={index}>{part.slice(1, -1)}</em> : part))
}

export function Title({ text, as: Tag = 'h2', className }: { text: string | null | undefined; as?: 'h2' | 'p'; className?: string }) {
  const rows = lines(text)
  if (!rows.length) return null

  return (
    <Tag className={className}>
      {rows.map((row, index) => (
        <span key={index} className="line">
          {index > 0 && ' '}
          <Accent text={row} />
        </span>
      ))}
    </Tag>
  )
}

export function Action({ label, link, storeUrl, secondary = false }: { label: string | null | undefined; link: string | null | undefined; storeUrl: string; secondary?: boolean }) {
  if (!label) return null
  return (
    <Link href={toRoute(link || '/', storeUrl)} className={secondary ? 'button button-secondary' : 'button'}>
      {label}
    </Link>
  )
}

export function Head({ settings, storeUrl, link }: { settings: Settings; storeUrl: string; link?: ReactNode }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="s-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Title text={title} />
        {text && <p className="s-text">{text}</p>}
      </div>
      {link}
    </header>
  )
}

type SectionAttributes = { [data: `data-${string}`]: string | number | boolean | undefined }

export function Section({ settings, name, children, ...rest }: { settings: Settings; name: string; children: ReactNode } & SectionAttributes) {
  const custom = settings.background_color || settings.text_color
  const style = custom ? ({ '--paper': settings.background_color ?? undefined, '--ink': settings.text_color ?? undefined } as CSSProperties) : undefined

  return (
    <section
      className={`s s-${name}`}
      data-tone={settings.tone && settings.tone !== 'default' ? settings.tone : undefined}
      data-custom={custom ? '' : undefined}
      data-pad={settings.padding ?? undefined}
      style={style}
      {...rest}
    >
      {children}
    </section>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type MediaProps = { banner: Banner | null | undefined; sizes: string; icon?: string; priority?: boolean; alt?: string; wide?: boolean }

export function Media({ banner, sizes, icon = 'lotus', priority = false, alt, wide = false }: MediaProps) {
  if (!banner)
    return (
      <span className="media media-empty" aria-hidden="true">
        <Icon name={icon} className="media-icon" />
      </span>
    )
  const common = { alt: alt ?? banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', wide ? WIDE : PORTRAIT) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  return (
    <picture className="media">
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )
}

export function Art({ banner, storeUrl, ...rest }: MediaProps & { banner: Banner; storeUrl: string }) {
  const media = <Media banner={banner} wide {...rest} />
  return banner.link ? (
    <Link href={toRoute(banner.link, storeUrl)} className="art">
      {media}
    </Link>
  ) : (
    <span className="art">{media}</span>
  )
}

export function Slider({ id, label, slides }: { id: string; label: string; slides: { key: number; content: ReactNode }[] }) {
  if (slides.length < 2) return slides[0]?.content ?? null

  return (
    <div className="slider" style={{ '--slides': slides.length } as CSSProperties}>
      <ul className="slides" role="region" aria-label={label} tabIndex={0}>
        {slides.map((slide, index) => (
          <li key={slide.key} id={`${id}-${index + 1}`}>
            {slide.content}
          </li>
        ))}
      </ul>
      <nav className="dots" aria-label={label}>
        {slides.map((slide, index) => (
          <a key={slide.key} href={`#${id}-${index + 1}`} aria-label={`Ir para ${index + 1} de ${slides.length}`} />
        ))}
      </nav>
    </div>
  )
}
