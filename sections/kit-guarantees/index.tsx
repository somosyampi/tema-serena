import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { Icon } from '../../src/icons'
import type { Props } from '../../src/shared'

const ICON_NAMES: Record<string, string> = { truck: 'entrega', return: 'troca', lock: 'cadeado', shield: 'escudo', card: 'cartao', chat: 'conversa', gift: 'presente', star: 'brilho', check: 'confirmado' }

export default function KitGuarantees({ settings, model }: Props) {
  return model.page === 'landing' && <LandingGuarantees settings={settings} icon={(name) => <Icon name={ICON_NAMES[name] ?? name} />} />
}
