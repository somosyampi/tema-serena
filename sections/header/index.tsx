import { CartButton } from '@yampi/store-components/cart'
import { CloseIcon, MenuIcon, SearchIcon } from '@yampi/store-components/icons'
import { toRoute } from '@yampi/store-components/lib/routes'
import { SearchBox } from '@yampi/store-components/search'
import type { Props, Settings } from '../../src/shared'
import { SearchFocus } from '../../src/search-focus'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const links = (settings.links as Settings[]).filter((link) => link.label)
  const styles = model.settings

  return (
    <header
      className="header"
      data-style={styles.header_style as string}
      data-mobile-menu={styles.mobile_menu as string}
      data-search={settings.search_style}
      data-sticky={styles.header_sticky || undefined}
      data-transparent={styles.header_transparent || undefined}
      data-line={settings.border || undefined}
    >
      <div className="header-bar">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
          <span className="menu-label">Menu</span>
        </button>

        <a href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="(min-width: 990px) 280px, 200px" loading="eager" /> : store.name}
        </a>

        <nav id="menu" popover="auto" className="nav" aria-label="Menu">
          <div className="nav-head">
            <p className="eyebrow">Menu</p>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <CloseIcon />
            </button>
          </div>
          <ul className="nav-list">
            {store.categories.map((category) => {
              const children = category.children?.data ?? []

              return (
                <li key={category.id}>
                  <a href={`/${category.slug}`}>{category.name}</a>
                  {children.length > 0 && (
                    <ul className="nav-sub">
                      <li className="nav-all">
                        <a href={`/${category.slug}`}>Ver tudo em {category.name}</a>
                      </li>
                      {children.map((child) => (
                        <li key={child.id}>
                          <a href={`/${category.slug}/${child.slug}`}>{child.name}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
            {settings.promotions &&
              store.promotions.map((promotion) => (
                <li key={promotion.slug}>
                  <a href={`/promocoes/${promotion.slug}`} className="nav-sale">
                    {promotion.name}
                  </a>
                </li>
              ))}
            {links.map((link) => (
              <li key={link.label}>
                <Link href={toRoute(link.link || '/', store.base_url)}>{link.label}</Link>
              </li>
            ))}
          </ul>
          {store.pages.length > 0 && (
            <ul className="nav-pages" aria-label="Atendimento">
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </nav>

        <div className="header-tools">
          {settings.search && (
            <>
              <button className="icon-button search-open" popoverTarget="busca" aria-label="Abrir busca">
                <SearchIcon />
              </button>
              <div id="busca" popover="auto" className="search-panel">
                <SearchBox
                  endpoint={model.searchUrl}
                  storeId={store.id}
                  complete={settings.search_complete !== false}
                  popular={settings.search_popular !== false}
                  terms={settings.search_terms?.split('\n')}
                  labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
                />
                <SearchFocus panel="busca" />
              </div>
            </>
          )}
          <CartButton labels={CART_LABELS} />
        </div>
      </div>
    </header>
  )
}
