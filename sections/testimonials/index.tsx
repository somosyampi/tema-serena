import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Head, Hint, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

type Quote = { photo: ImageValue | null; text: string; name: string; detail?: string | null; rating: number; href?: string }

const EXAMPLES: Quote[] = [1, 2, 3].map(() => ({ photo: null, text: 'O depoimento de quem já comprou aparece aqui, com a foto, o nome e a nota que deu.', name: 'Nome da cliente', detail: 'Produto favorito', rating: 5 }))

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

export default function Testimonials({ settings, store, preview }: Props) {
  const written: Quote[] = (settings.items as Settings[]).filter((item) => item.quote && item.name).map((item) => ({ photo: item.photo, text: item.quote, name: item.name, detail: item.detail, rating: Number(item.rating) }))
  const reviews: Quote[] = (settings.reviews as ReviewValue[]).map((review) => ({
    photo: null,
    text: review.message,
    name: review.name,
    detail: review.product?.name,
    rating: review.rating,
    href: review.product ? `/${review.product.slug}/p` : undefined,
  }))
  const given = [...written, ...reviews]
  const quotes = given.length || !preview ? given : EXAMPLES
  if (!quotes.length) return null
  const large = settings.photo_style === 'large'

  return (
    <Section settings={settings} name="testimonials" data-photos={large ? 'large' : undefined}>
      <Head settings={settings} storeUrl={store.base_url} />
      <ul className="quotes" role="region" aria-label={(settings.title || 'Depoimentos').replaceAll('*', '')} tabIndex={0} style={{ '--visible': settings.visible } as CSSProperties}>
        {quotes.map((quote, index) => (
          <li key={index} className="quote">
            {large && quote.photo && (
              <span className="quote-photo">
                <Image src={quote.photo.url} alt={quote.photo.alt || ''} fill sizes="(min-width: 990px) 30vw, 80vw" />
              </span>
            )}
            {quote.rating > 0 && <Rating value={quote.rating} />}
            <blockquote>
              <p>{quote.text}</p>
            </blockquote>
            <p className="quote-by">
              {!(large && quote.photo) && (
                <span className="avatar" aria-hidden="true">
                  {quote.photo ? <Image src={quote.photo.url} alt="" width={56} height={56} /> : initials(quote.name)}
                </span>
              )}
              <span>
                <strong>{quote.name}</strong>
                {quote.detail && (quote.href ? <a href={quote.href}>{quote.detail}</a> : <span>{quote.detail}</span>)}
              </span>
            </p>
          </li>
        ))}
      </ul>
      {!given.length && <Hint>Escreva os depoimentos ou escolha avaliações da loja. Sem eles, a seção não aparece na loja.</Hint>}
    </Section>
  )
}
