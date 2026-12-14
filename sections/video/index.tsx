import { Video } from '@useyampi/store-components/video'
import { EXAMPLE_IMAGE, Head, Hint, Section, type Props } from '../../src/shared'

export default function VideoSection({ settings, store, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Section settings={settings} name="video" data-width={settings.width}>
      <Head settings={settings} storeUrl={store.base_url} />
      <div className="video-frame">
        {settings.url ? (
          <Video url={settings.url} title={settings.title || 'Vídeo'} sizes={settings.width === 'full' ? '100vw' : '(min-width: 990px) 960px, 100vw'} />
        ) : (
          <>
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
            <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
          </>
        )}
      </div>
    </Section>
  )
}
