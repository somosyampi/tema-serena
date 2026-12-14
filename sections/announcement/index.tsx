import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { lines, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free

  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter(Boolean).join(' · ')
}

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const written = lines(settings.messages).slice(0, 3)
  const messages = written.length ? written : [payment(store)].filter(Boolean)
  if (!messages.length) return null

  return (
    <div className="announcement" data-count={messages.length}>
      <ul>
        {messages.map((message, index) => (
          <li key={index} style={{ '--i': index } as CSSProperties}>
            {settings.link ? <Link href={toRoute(settings.link, store.base_url)}>{message}</Link> : message}
          </li>
        ))}
      </ul>
      {messages.length > 1 && (
        <label className="announcement-pause">
          <input type="checkbox" />
          <span className="sr-only">Pausar os avisos</span>
        </label>
      )}
    </div>
  )
}
