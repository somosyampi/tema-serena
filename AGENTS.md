# tema-serena

O Serena é um tema da vitrine nova da Yampi, para lojas de bem-estar. A plataforma da Yampi monta o modelo de
cada página com o núcleo (`@yampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o
uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets Sálvia, Areia e Noite.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o que mais de uma seção usa (`shared.tsx`, `card.tsx`, `listing.tsx`, `icons.tsx`) e os
  substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e o `fonts.css`, com as fontes do tema.
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@yampi/store-components`, use só as peças de comportamento
   (preço, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras. O card de produto é o do
   tema (`src/card.tsx`).
3. **Só quatro pacotes:** `react`, `react-dom`, `@yampi/store-components` e `@yampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Uma ilha é um componente `'use client'`,
   exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. Menu, busca no celular, filtros e sacola são popover e
   `<dialog>` nativos; carrosséis são `scroll-snap`.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. As configurações globais chegam como
   `--c-*` e outras variáveis em `:root`; dentro das seções, use `--paper`, `--ink`, `--muted`, `--line`,
   `--surface` e `--accent`, que o tom de cada seção troca.
8. **Seção de conteúdo nova** usa o `Section` do `src/shared.tsx`, que aplica o tom, o espaço e as cores do
   editor, e o `Head` ou o `Title` para o sobretítulo e o título, em que `*palavra*` vira o destaque em itálico.
   Exemplo de conteúdo (imagem, produto, depoimento) aparece só no editor, com `preview`; na loja, a seção sem
   dado não aparece.
9. **Ícone novo** entra em `src/icons.tsx` e ganha o SVG com os mesmos traços em `public/icons/`, que é a imagem
   da opção no editor.
10. **Fonte nova** entra só em woff2, nos subconjuntos latin e latin-ext, com o hash no nome do arquivo (o
    `_headers` as guarda por um ano), a `@font-face` no `styles/fonts.css`, a de reserva com as métricas e a
    entrada no pré-carregamento do `src/index.tsx`.
11. **Estilo novo de uma parte** (cabeçalho, carrinho, rodapé, card, galeria, informações do produto, filtros) é
    uma opção do `select` dela no grupo Estilos do `config/settings_schema.json`. O valor chega ao HTML como
    `data-*` e o CSS desenha cada estilo pelo atributo. Cada preset escolhe um estilo de cada parte.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste: o
  `yampi theme push` devolve o link. Olhe o computador e o celular, e os três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request, com a label `headless-store`. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
