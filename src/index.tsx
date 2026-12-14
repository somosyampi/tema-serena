import type { Model } from '@useyampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

// ponytail: o CSS vai inteiro em cada página, e aqui só sai comentário e espaço; um minificador de verdade entra no
// build do núcleo, se o tamanho voltar a pesar.
const css = (fonts + theme)
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/:\s+/g, ':')
  .replaceAll(';}', '}')
  .trim()

const FONTS: Record<string, string> = { Fraunces: 'fraunces-latin.ae2661e1.woff2', Lora: 'lora-latin.6b102ab3.woff2', Karla: 'karla-latin.4527ba8d.woff2' }

const preload = ({ font_heading, font_body }: Model['settings']) =>
  [...new Set([font_heading, font_body].map((family) => FONTS[/^"?([\w ]+)/.exec(String(family ?? ''))?.[1] ?? '']).filter(Boolean))]
    .map((file) => `</_yampi/tema/fonts/${file}>; rel=preload; as=font; type="font/woff2"; crossorigin`)
    .join(', ')

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    const link = preload(model.settings)
    return new Response(stream, { headers: { 'content-type': 'text/html; charset=utf-8', ...(link && { link }) } })
  },
} satisfies ExportedHandler
