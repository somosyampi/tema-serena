import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Icon } from '../../src/icons'
import { Title, type Props } from '../../src/shared'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', pinterest: 'Pinterest', facebook: 'Facebook', twitter: 'X' }
const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`] as string }] : []))
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean).join(' · ')
  const about = settings.text || store.description

  return (
    <footer className="footer" data-style={model.settings.footer_style as string}>
      <div className="footer-top">
        <div className="footer-brand">
          <Icon name={settings.icon} className="footer-mark" />
          <Title as="p" className="footer-tagline" text={settings.tagline} />
          {about && <p className="footer-about">{about}</p>}
          {profiles.length > 0 && (
            <ul className="footer-social" aria-label="Redes sociais">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.url} target="_blank" rel="noopener">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {settings.categories && store.categories.length > 0 && (
          <nav aria-label="Categorias no rodapé">
            <h2>{settings.categories_title || 'Categorias'}</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <a href={`/${category.slug}`}>{category.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {settings.pages && store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>{settings.pages_title || 'Atendimento'}</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(whatsapp || phone || email) && (
          <div>
            <h2>Fale com a gente</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                    WhatsApp {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="footer-bottom">
        {settings.payments && store.payments.length > 0 && <Payments payments={store.payments} />}
        <p className="footer-legal">
          © {store.name}
          {legal && ` · ${legal}`}
        </p>
      </div>
    </footer>
  )
}
