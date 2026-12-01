# Banners de demonstração

Banners das lojas de demonstração do Serena, com o texto já na imagem, nas fontes (Fraunces e Karla) e nas cores
dos presets. O texto é de exemplo, sem marca real.

## Principais

Para o banner principal no layout "Só o banner": a versão de computador vai na imagem do banner e a de celular,
na imagem para celular.

| Banner | Campanha | Computador (2400 × 1000) | Celular (1080 × 1440) |
| --- | --- | --- | --- |
| 1 | Lançamento do blend Noite Serena, no escuro do preset Noite | `principal-1-computador.webp` | `principal-1-celular.webp` |
| 2 | Coleção de aromas, em sálvia e areia | `principal-2-computador.webp` | `principal-2-celular.webp` |
| 3 | Semana do autocuidado, até 30% off, em terracota | `principal-3-computador.webp` | `principal-3-celular.webp` |
| 4 | Kits para presentear | `principal-4-computador.webp` | `principal-4-celular.webp` |
| 5 | Institucional: do campo ao seu ritual | `principal-5-computador.webp` | `principal-5-celular.webp` |

## Secundários

Em 1200 × 1500 (4:5), para o meio da home: a seção de banners promocionais, com dois ou três lado a lado, ou o
carrossel de imagens, que corta em 4:5.

| Banner | Tema | Arquivo |
| --- | --- | --- |
| 1 | Yoga em casa | `secundario-1.webp` |
| 2 | Chás a granel | `secundario-2.webp` |
| 3 | Velas de soja | `secundario-3.webp` |
| 4 | Clube do Ritual, a assinatura | `secundario-4.webp` |

## Como refazer

Cada banner é um HTML com o `banners.css`, que lê as fontes de `public/fonts`. O mesmo arquivo dá as duas versões
dos principais: em paisagem, a de computador; em retrato, a de celular.

1. As fotos não ficam no repositório. Baixe cada uma pela origem indicada no [CREDITS.md](CREDITS.md) para
   `demo/banners/fotos/`, com o nome de arquivo da tabela.
2. Abra o HTML no Chrome no tamanho exato, sem margem e com escala 1, e capture a tela.
3. Converta com `cwebp -q 82`.
