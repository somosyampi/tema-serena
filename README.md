# Serena

Tema de bem-estar da vitrine nova da Yampi, para lojas de autocuidado, aromaterapia, chás e yoga: formas
orgânicas, cores de sálvia, areia e terracota e um ritmo calmo, com muito ar.

## Usar numa loja

Instale o Serena pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que ele traz

- Três estilos prontos, Sálvia, Areia e Noite, e configurações globais de cores, tipografia, botões, layout, cards
  de produto, formas das imagens, textura e animações.
- Estilos para combinar: logo à esquerda ou no centro, menu no topo ou lateral, rodapé em colunas, centralizado ou
  compacto, carrinho lateral ou flutuante, miniaturas das fotos ao lado ou abaixo e filtros na lateral ou num
  painel. Os presets combinam esses estilos.
- Seções do nicho: rituais (o passo a passo com os produtos de cada etapa), bem-estar por intenção, kit ou
  assinatura em destaque e manifesto.
- Banner principal, banners promocionais, carrossel de imagens, vitrine de coleção, produtos em destaque,
  categorias, imagem com texto, texto, depoimentos com foto, perguntas frequentes, benefícios e vídeo. Cada uma
  tem tom de fundo, espaço e cores próprios no editor.
- Páginas de produto, vitrine, busca e conteúdo com o mesmo desenho, com filtros, ordenação e paginação em links.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o bloco do catálogo de temas.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@yampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

O tema serve as próprias fontes, em `public/fonts/`, só em woff2 e nos subconjuntos latin e latin-ext. As três
vêm do Google Fonts, com a licença SIL Open Font License 1.1 ([`public/fonts/OFL.txt`](public/fonts/OFL.txt)):

- [Fraunces](https://fonts.google.com/specimen/Fraunces), dos títulos, na versão suave;
- [Lora](https://fonts.google.com/specimen/Lora), a outra opção com serifa, para títulos ou texto;
- [Karla](https://fonts.google.com/specimen/Karla), do texto.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do tema é a MIT
([`LICENSE`](LICENSE)).
