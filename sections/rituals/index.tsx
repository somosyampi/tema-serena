import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Mini } from '../../src/card'
import { Icon } from '../../src/icons'
import { Action, Head, Hint, Section, type Props, type Settings } from '../../src/shared'

export default function Rituals({ settings, store, preview }: Props) {
  const steps = (settings.steps as Settings[]).filter((step) => step.title)
  if (!steps.length) return null

  return (
    <Section settings={settings} name="rituals" data-layout={settings.layout}>
      <Head settings={settings} storeUrl={store.base_url} link={<Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} secondary />} />
      <ol className="steps">
        {steps.map((step, index) => {
          const product = step.product as CardProduct | null

          return (
            <li key={index} className="step">
              <span className="step-mark" aria-hidden="true">
                <Icon name={step.icon} />
              </span>
              <div className="step-body">
                <p className="eyebrow">
                  Passo {index + 1}
                  {step.duration && ` · ${step.duration}`}
                </p>
                <h3>{step.title}</h3>
                {step.text && <p className="step-text">{step.text}</p>}
                {product ? <Mini product={product} /> : preview && <Hint>Escolha um produto para este passo.</Hint>}
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
