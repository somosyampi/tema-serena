import { Grid } from '../../src/card'
import { Head, Hint, Section, type Props } from '../../src/shared'

export default function ProductRelated({ settings, store, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <Section settings={settings} name="related">
      <Head settings={settings} storeUrl={store.base_url} />
      <Grid products={model.product.similars} settings={model.settings} columns={settings.columns} carousel={settings.layout === 'carousel'} />
    </Section>
  )
}
