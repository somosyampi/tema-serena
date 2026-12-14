import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import { Icon } from './icons'
import type { Settings } from './shared'
import { storeRoute } from './shims/link'

const CART_LABELS = {
  title: 'Sua sacola',
  close: 'Fechar sacola',
  empty: 'Sua sacola está vazia.',
  failed: 'Não foi possível atualizar a sacola. Tente novamente.',
  checkout: 'Finalizar compra',
}

const cartOptions = (settings: Settings, storeUrl: string) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: storeRoute(toRoute((settings.cart_empty_link as string | null) || '/', storeUrl)) } : undefined,
  },
})

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => {
    const Own = registry[section.type]

    return (
      // @ts-expect-error
      <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
        {Own && <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} />}
      </yampi-section>
    )
  })
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(model.settings, model.store.base_url)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function NotFound() {
  return (
    <section className="s s-missing">
      <span className="media media-empty" aria-hidden="true">
        <Icon name="folha" className="media-icon" />
      </span>
      <p className="eyebrow">Erro 404</p>
      <h1>
        Esta página <em>se perdeu</em> pelo caminho
      </h1>
      <p className="s-text">O endereço pode ter mudado ou o produto saiu de linha. Respire fundo: a loja continua aqui.</p>
      <a href="/" className="button">
        Voltar para o início
      </a>
    </section>
  )
}

export function Page({ model }: { model: Model }) {
  const { store, settings } = model

  return (
    <div className="site" data-buttons={settings.button_style as string} data-cards={settings.card_style as string}>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} labels={CART_LABELS} {...cartOptions(settings, store.base_url)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined} data-page={model.page}>
          {model.page === 'home' && <h1 className="sr-only">{store.name}</h1>}
          {model.page === 'not-found' ? <NotFound /> : <Sections model={model} />}
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </div>
  )
}

declare const __CLIENT_SCRIPT__: string
