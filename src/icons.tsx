const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

export const ICONS: Record<string, { label: string; paths: string[] }> = {
  folha: { label: 'Folha / Natural', paths: ['M4.5 19.5C4.5 11 9.5 5 19.5 4.5 19 14.5 13 19.5 4.5 19.5Z', 'M4.5 19.5 13 11'] },
  gota: { label: 'Gota / Hidratação', paths: ['M12 3.5C9 8 6.5 11 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11 15 8 12 3.5Z', 'M9.5 15a2.5 2.5 0 0 0 2.5 2.5'] },
  lua: { label: 'Lua / Sono', paths: ['M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5Z'] },
  sol: { label: 'Sol / Energia', paths: [circle(12, 12, 4), 'M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4'] },
  broto: { label: 'Broto / Crescimento', paths: ['M12 20v-8', 'M12 12C12 8 9.5 6 5.5 6c0 4 2.5 6 6.5 6Z', 'M12 10c0-3.5 2.5-5.5 6.5-5.5 0 3.5-2.5 5.5-6.5 5.5Z', 'M7.5 20h9'] },
  lotus: { label: 'Lótus / Equilíbrio', paths: ['M12 18c-2.2-2.4-3.3-5-3.3-7.8 0-1.9.9-3.6 3.3-5.7 2.4 2.1 3.3 3.8 3.3 5.7 0 2.8-1.1 5.4-3.3 7.8Z', 'M12 18c-4.6 0-8-2.6-9-6.5 2.8 0 4.7.6 6 1.8', 'M12 18c4.6 0 8-2.6 9-6.5-2.8 0-4.7.6-6 1.8'] },
  onda: { label: 'Onda / Calma', paths: ['M3 9.5c1.5 0 2.2-1.5 4.5-1.5s3 1.5 4.5 1.5 2.2-1.5 4.5-1.5 3 1.5 4.5 1.5', 'M3 14.5c1.5 0 2.2-1.5 4.5-1.5s3 1.5 4.5 1.5 2.2-1.5 4.5-1.5 3 1.5 4.5 1.5'] },
  montanha: { label: 'Montanha / Foco', paths: ['M2.5 19.5 9 8.5l3.6 6.1 2.1-3.1 6.8 8Z', 'M6.9 12.1 9 13.6l2-1.5'] },
  chama: { label: 'Chama / Aromas', paths: ['M12 3.5c3.2 3.4 5 6.2 5 9.5a5 5 0 0 1-10 0c0-1.9.9-3.5 2.4-4.9.1 1.8.9 2.9 2 3.4.6-2.4.9-5 .6-8Z'] },
  xicara: { label: 'Xícara / Chás', paths: ['M5 10.5h11v3.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z', 'M16 11.5h1.3a2.3 2.3 0 0 1 0 4.6H16', 'M8.5 3.5c-.9 1.1.9 1.9 0 3.5M12 3.5c-.9 1.1.9 1.9 0 3.5', 'M4.5 21h13'] },
  respiro: { label: 'Vento / Respiração', paths: ['M3 9h11.5a2.75 2.75 0 1 0-2.75-2.75', 'M3 13h15.5a2.75 2.75 0 1 1-2.75 2.75', 'M3 17h6'] },
  brilho: { label: 'Brilho / Autocuidado', paths: ['M11 3.5c.6 4 2.6 6 6.5 6.5-3.9.5-5.9 2.5-6.5 6.5-.6-4-2.6-6-6.5-6.5 3.9-.5 5.9-2.5 6.5-6.5Z', 'M18.5 15c.3 1.4.9 2 2.3 2.3-1.4.3-2 .9-2.3 2.3-.3-1.4-.9-2-2.3-2.3 1.4-.3 2-.9 2.3-2.3Z'] },
  coracao: { label: 'Coração / Cuidado', paths: ['M12 19.5s-7.5-4.4-7.5-10A4 4 0 0 1 12 7.2a4 4 0 0 1 7.5 2.3c0 5.6-7.5 10-7.5 10Z'] },
  entrega: { label: 'Frete / Entrega', paths: ['M2.5 6.5h11v10h-11Z', 'M13.5 9.5h4l3 3.5v3.5h-7', circle(6.5, 17.5, 1.7), circle(16.5, 17.5, 1.7)] },
  cartao: { label: 'Cartão / Parcelas', paths: ['M3 6h18v12H3Z', 'M3 10h18', 'M6.5 14.5h4'] },
  pix: { label: 'Pix / Desconto', paths: ['M12 3.5 20.5 12 12 20.5 3.5 12Z', 'M8 8l4 4 4-4M8 16l4-4 4 4'] },
  cadeado: { label: 'Segurança', paths: ['M5.5 10.5h13v9.5h-13Z', 'M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7', 'M12 14.5v2'] },
  troca: { label: 'Troca / Devolução', paths: ['M19.5 9A7.5 7.5 0 0 0 6 6.2L4.5 7.8', 'M4.5 15A7.5 7.5 0 0 0 18 17.8l1.5-1.6', 'M4.5 3.8v4h4M19.5 20.2v-4h-4'] },
  presente: { label: 'Presente / Brinde', paths: ['M3.5 9.5h17v3.5h-17Z', 'M5 13v7h14v-7', 'M12 9.5V20', 'M12 9.5C10.6 6.4 7 5.9 7 7.8S10.3 9.5 12 9.5Zm0 0c1.4-3.1 5-3.6 5-1.7S13.7 9.5 12 9.5Z'] },
  conversa: { label: 'Atendimento', paths: ['M4 5h16v10.5h-8.5L7 19.5v-4H4Z', 'M8 9.5h8M8 12h5'] },
  relogio: { label: 'Prazo / Tempo', paths: [circle(12, 12, 8.5), 'M12 7.5V12l3 2'] },
  escudo: { label: 'Garantia', paths: ['M12 3.5 19 6v5.6c0 4.2-2.9 7.6-7 8.9-4.1-1.3-7-4.7-7-8.9V6l7-2.5Z', 'm9 12 2 2 4-4'] },
  confirmado: { label: 'Confirmado', paths: ['m5 12.5 4.5 4.5L19 7.5'] },
}

export function Icon({ name, className = 'icon' }: { name: string | null | undefined; className?: string }) {
  const icon = ICONS[name ?? '']
  if (!icon) return null

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon.paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
