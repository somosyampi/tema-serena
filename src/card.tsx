import { Flags } from '@yampi/store-components/flags'
import { brl } from '@yampi/store-components/lib/format'
import { quickBuySku } from '@yampi/store-components/lib/cart'
import type { CardProduct } from '@yampi/store-components/lib/types'
import { Price } from '@yampi/store-components/price'
import { QuickBuy } from '@yampi/store-components/quick-buy'
import { Rating } from '@yampi/store-components/rating'
import type { CSSProperties } from 'react'
import type { Settings } from './shared'
import Image from './shims/image'

const CARD_SIZES = '(min-width: 1200px) 300px, (min-width: 700px) 30vw, 48vw'
const QUICK_LABELS = { add: 'Adicionar {name} à sacola' }

type CardOptions = { quickBuy: boolean; hover: boolean; installments: boolean; pix: boolean; rating: boolean }

const cardOptions = (settings: Settings): CardOptions => ({
  quickBuy: settings.quick_buy !== false,
  hover: settings.card_hover !== false,
  installments: settings.card_installments !== false,
  pix: settings.card_pix !== false,
  rating: settings.card_rating !== false,
})

function Card({ product, options, sizes = CARD_SIZES, eager = false }: { product: CardProduct; options: CardOptions; sizes?: string; eager?: boolean }) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const quick = options.quickBuy ? quickBuySku(product) : null
  const installments = options.installments ? prices.installments?.data?.text : null
  const pix = options.pix && prices.pix && prices.pix.discount_percent > 0 ? prices.pix.price : null

  return (
    <li className="card">
      <a href={`/${product.slug}/p`} className="card-link">
        <span className="card-media">
          {first && <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} />}
          {options.hover && second && <Image src={second.url} alt="" fill sizes={sizes} loading="lazy" className="card-alt" />}
          <span className="card-badges">
            {prices.has_promotion && prices.percent_discount >= 1 && <span className="badge badge-sale">−{Math.round(prices.percent_discount)}%</span>}
            <Flags flags={product.flags?.data} />
          </span>
        </span>
        <span className="card-name">{product.name}</span>
      </a>
      {options.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      <Price prices={prices} />
      {(pix || installments) && (
        <p className="card-note">
          {pix ? `${brl(pix)} no Pix` : `ou ${installments}`}
        </p>
      )}
      {quick && <QuickBuy skuId={quick} name={product.name} labels={QUICK_LABELS} />}
    </li>
  )
}

export function Mini({ product }: { product: CardProduct }) {
  const image = product.images.data[0]

  return (
    <div className="mini">
      <a href={`/${product.slug}/p`} className="mini-link">
        <span className="mini-media">{image && <Image src={image.url} alt="" fill sizes="96px" />}</span>
        <span className="mini-name">{product.name}</span>
      </a>
      <Price prices={product.prices.data} />
    </div>
  )
}

export function Grid({ products, settings, columns, mobile, carousel = false, eager = 0, sizes }: { products: CardProduct[]; settings: Settings; columns?: number; mobile?: number; carousel?: boolean; eager?: number; sizes?: string }) {
  const options = cardOptions(settings)

  return (
    <ul className="grid" data-carousel={carousel || undefined} style={{ '--cols': columns, '--cols-m': mobile } as CSSProperties}>
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )
}
