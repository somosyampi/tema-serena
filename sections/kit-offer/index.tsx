import { LandingOffer } from '@useyampi/store-components/landing-offer'
import type { Props } from '../../src/shared'
import { PHOTO_SIZES, THUMB, KIT_LABELS } from '../product-main'

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product

  return (
    <div className="s s-product" data-gallery={model.settings.gallery_style as string}>
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ addKit: KIT_LABELS.add }}
      />
    </div>
  )
}
