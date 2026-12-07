import { Crumbs } from '@yampi/store-components/crumbs'
import { JsonLd } from '@yampi/store-components/json-ld'
import { KitOffer } from '@yampi/store-components/kit'
import { plain } from '@yampi/store-components/lib/format'
import { productSchema } from '@yampi/store-components/lib/schema'
import { ProductView } from '@yampi/store-components/product-view'
import { Prose } from '@yampi/store-components/prose'
import { Specs } from '@yampi/store-components/specs'
import { SpendTiers } from '@yampi/store-components/spend-tiers'
import { Video } from '@yampi/store-components/video'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 990px) 44vw, 92vw'
export const THUMB = { width: 72, height: 90 }
export const KIT_LABELS = { add: 'Adicionar kit à sacola' }

function chapters(html: string, count: number) {
  const parts = html.split(/(?<=<\/p>)/i).filter((part) => part.trim())
  const size = Math.max(1, Math.min(parts.length, count))
  return Array.from({ length: size }, (_, index) => parts.slice(Math.floor((index * parts.length) / size), Math.floor(((index + 1) * parts.length) / size)).join(''))
}

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const highlights = (settings.highlights as Settings[]).filter((item) => item.text)
  const tabs = model.settings.product_info === 'tabs'
  const story = settings.info_layout !== 'standard'
  const photos = product.images.slice(1)
  const specifications = settings.show_specifications ? product.specifications : null
  const info = [
    product.description && { title: settings.description_title || 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { title: settings.specifications_title || 'Detalhes', body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      title: 'Entrega e trocas',
      body: (
        <div className="prose">
          <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
          <ul>
            {store.pages.map((page) => (
              <li key={page.slug}>
                <a href={`/atendimento/${page.slug}`}>{page.name}</a>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ].filter((item) => !!item)
  const more = story ? info.slice((product.description ? 1 : 0) + (specifications ? 1 : 0)) : info

  return (
    <div className="s s-product" data-gallery={model.settings.gallery_style as string} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{
          add: settings.add_label || 'Adicionar à sacola',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {highlights.length > 0 && (
          <ul className="product-highlights">
            {highlights.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {more.length > 0 && (
          <div className="product-more" data-info={tabs ? 'tabs' : undefined}>
            {more.map((item, index) => (
              <details key={index} className="accordion" name={tabs ? 'info' : undefined} open={tabs ? index === 0 : item.open}>
                <summary>
                  <h2>{item.title}</h2>
                </summary>
                {item.body}
              </details>
            ))}
          </div>
        )}
      </ProductView>

      {story && (product.description || specifications) && (
        <section className="product-story" aria-label={settings.description_title || 'Descrição'}>
          {product.description &&
            chapters(product.description, photos.length).map((html, index) => (
              <div key={index} className="story-chapter" data-flip={index % 2 === 1 || undefined}>
                {photos[index] && (
                  <div className="story-photo">
                    <Image src={photos[index].url} alt="" fill sizes={PHOTO_SIZES} />
                  </div>
                )}
                <Prose html={html} />
              </div>
            ))}
          {specifications && (
            <div className="story-specs">
              <h2>{settings.specifications_title || 'Detalhes'}</h2>
              <Specs html={specifications} />
            </div>
          )}
        </section>
      )}
    </div>
  )
}
