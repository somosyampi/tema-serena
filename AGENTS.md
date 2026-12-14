# tema-serena

O Serena é um tema da vitrine nova da Yampi, para lojas de bem-estar. A plataforma da Yampi monta o modelo de
cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o
uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets Sálvia, Areia e Noite.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o que mais de uma seção usa (`shared.tsx`, `card.tsx`, `listing.tsx`, `icons.tsx`) e os
  substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e o `fonts.css`, com as fontes do tema.
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras. O card de produto é o do
   tema (`src/card.tsx`).
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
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
10. **Fonte nova** entra só em woff2, nos subconjuntos latin e latin-ext, com o hash no nome do arquivo, a
    `@font-face` no `styles/fonts.css`, a de reserva com as métricas e a
    entrada no pré-carregamento do `src/index.tsx`.
11. **Estilo novo de uma parte** (cabeçalho, carrinho, rodapé, card, galeria, informações do produto, filtros) é
    uma opção do `select` dela no grupo Estilos do `config/settings_schema.json`. O valor chega ao HTML como
    `data-*` e o CSS desenha cada estilo pelo atributo. Cada preset escolhe um estilo de cada parte.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit à sacola" (`addKit`, `KIT_LABELS`, da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. Os ícones `escudo` e
  `confirmado` das garantias estão no `src/icons.tsx`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `carousel`, `faq`,
  `image-text`, `intentions`, `manifesto`, `perks`, `rich-text`, `rituals`, `testimonials` e `video`. As outras
  (`categories`, `featured`, `kit` e `shelf`) ficaram de fora: listam outros produtos, levam para outras páginas
  da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva os banners até a borda, dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o texto longo
  (`.prose`) fica em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: em história, o padrão, com a descrição abaixo do produto em blocos que alternam o texto,
  dividido nos parágrafos, e as fotos do produto a partir da segunda, e os detalhes no fim (com uma foto só,
  fica o texto), e acordeão ou abas, como na configuração global.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** bem-estar e autocuidado: aromaterapia, chás, velas, óleos, kits e assinaturas.
- **Tom:** calmo e sem pressa, de natureza e de ritual. Os textos convidam em vez de empurrar ("Desacelere. O
  cuidado *começa* em você.", "Para completar o ritual") e falam de intenção: dormir, relaxar, foco. A palavra
  do título entre `*asteriscos*` sai em itálico, na cor do acento.
- **Tipografia:** Fraunces nos títulos, na versão suave e no peso 350, uma serifa macia e leve; Karla no texto,
  sem serifa e de traço simples, com folga (165%). A Lora é a outra serifada, a do preset Areia. Rótulos em
  maiúsculas espaçadas; botões em letra normal.
- **Cores:** sálvia, areia e terracota: `--paper` e `--surface` em areia, `--ink` verde-musgo escuro, `--accent`
  sálvia, `--c-sale` terracota, e o aviso e o rodapé em verde-floresta. Cada seção escolhe o tom do fundo
  (página, superfície, destaque suave, destaque ou invertido); os cartões de intenção têm tintas próprias.
- **Formas e ritmo:** formas orgânicas: as fotos saem em bolha (`--organic`, ou arco, círculo, cantos suaves e
  retas em `shape`), os cantos têm 24px e o botão, 40px. Atrás das seções, manchas orgânicas na opacidade de
  `texture` "respiram" devagar (`breathe`, de 14 a 24s). Muito espaço: seções de 56 a 116px vezes `spacing`.
- **Variações:** cabeçalho clássico, centralizado ou mínimo; carrinho lateral, em janela ou flutuante; rodapé em
  colunas, centralizado ou compacto; card em cartão, editorial ou com o texto sobre a foto; galeria com
  miniaturas ao lado, abaixo ou em pontos; filtros na lateral, num painel ou numa barra; banner principal com
  texto e imagem, texto sobre a imagem ou só os banners; categorias em círculos, cartões ou lista.
- **Presets:** Sálvia (o padrão), Areia (terracota e areia quente, Lora, botão de 6px em maiúsculas, foto em
  arco, card editorial centrado, cabeçalho centralizado) e Noite (verde quase preto com sálvia clara, Fraunces
  300, botão de contorno, foto em círculo, card sobre a foto, mais textura e cabeçalho mínimo e transparente).
- **Fotos:** natureza e objetos de ritual em luz natural e suave: folhas, ervas, xícara com vapor, vela, frasco
  âmbar, pedra, linho. Mãos podem aparecer; rosto identificável e logo, não.
- **Evite:** cor viva, preto puro, canto reto e grade rígida no padrão; animação rápida; urgência (contador,
  "corra", "últimas unidades") e promessa de cura ou efeito terapêutico.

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

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
