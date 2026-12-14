import { Crumbs } from '@useyampi/store-components/crumbs'
import { Prose } from '@useyampi/store-components/prose'
import type { Props } from '../../src/shared'

export default function PageContent({ settings, store, model }: Props) {
  if (model.page !== 'content') return null
  const { content } = model
  const others = settings.show_pages ? store.pages : []

  return (
    <div className="s s-page" data-aside={others.length > 1 || undefined}>
      <header className="page-head">
        <Crumbs trail={[]} current={content.name} siteUrl={model.siteUrl} />
        <h1>{content.name}</h1>
      </header>
      <div className="page-body">
        {others.length > 1 && (
          <nav className="page-nav" aria-label={settings.pages_title || 'Atendimento'}>
            <p className="eyebrow">{settings.pages_title || 'Atendimento'}</p>
            <ul>
              {others.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`} aria-current={page.name === content.name ? 'page' : undefined}>
                    {page.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <article>
          <Prose html={content.html} level={2} />
        </article>
      </div>
    </div>
  )
}
