import { JsonLd } from '@useyampi/store-components/json-ld'
import type { RichText as Value } from '@useyampi/store-components/lib/rich-text'
import { RichText } from '@useyampi/store-components/rich-text'
import { Action, Head, Section, type Props, type Settings } from '../../src/shared'

const plain = (value: Value) => value.flatMap((block) => (block.type === 'paragraph' ? [block.children] : block.items)).map((runs) => runs.map((run) => run.text).join('')).join('\n')

export default function Faq({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Section settings={settings} name="faq" data-layout={settings.layout}>
      {settings.schema && (
        <JsonLd
          data={{
            '@type': 'FAQPage',
            mainEntity: items.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: plain(item.answer ?? []) } })),
          }}
        />
      )}
      <Head settings={settings} storeUrl={store.base_url} link={<Action label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} secondary />} />
      <div className="faq-list">
        {items.map((item, index) => (
          <details key={index} className="faq" name={settings.single ? `faq-${id}` : undefined} open={settings.open_first && index === 0}>
            <summary>{item.question}</summary>
            <RichText value={item.answer ?? []} />
          </details>
        ))}
      </div>
    </Section>
  )
}
