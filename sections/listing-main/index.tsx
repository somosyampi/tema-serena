import { Catalog } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function ListingMain({ settings, store, model }: Props) {
  if (model.page !== 'listing') return null
  return <Catalog store={store} listing={model.listing} settings={settings} globals={model.settings} />
}
