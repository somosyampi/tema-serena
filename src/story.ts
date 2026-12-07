const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

export function paragraphs(html: string) {
  const cuts: number[] = []
  let depth = 0
  for (const match of html.matchAll(/<(\/?)([a-z][\w-]*)\b[^>]*?(\/?)>/gi)) {
    const [tag, closing, name, selfClosing] = match
    const element = name.toLowerCase()
    if (VOID.has(element) || selfClosing) continue
    if (!closing) {
      depth++
      continue
    }
    depth = Math.max(0, depth - 1)
    if (depth === 0 && element === 'p') cuts.push(match.index + tag.length)
  }
  if (!cuts.length) return [html]
  return [...cuts, html.length].map((end, index, all) => html.slice(index ? all[index - 1] : 0, end)).filter((part) => part.trim())
}

export function chapters(html: string, count: number) {
  const parts = paragraphs(html)
  const size = Math.max(1, Math.min(parts.length, count))
  return Array.from({ length: size }, (_, index) => parts.slice(Math.floor((index * parts.length) / size), Math.floor(((index + 1) * parts.length) / size)).join(''))
}
