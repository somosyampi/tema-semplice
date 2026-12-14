# tema-semplice

O Semplice é o tema padrão da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o
núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`),
  os traçados dos ícones (`icons.ts`), o código do navegador e as ilhas (`client.tsx`) e os substitutos de `next/*`
  (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   carrosséis são scroll-snap, com setas e marcadores do próprio CSS (`::scroll-button`, `::scroll-marker`) onde
   o navegador tem. Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que usam o
   mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--btn`), que o esquema de cores (`data-scheme`) de cada
   seção troca. Cor fixa no CSS, só no que fica sobre foto.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, carrinho, rodapé, card,
   galeria do produto, filtros) moram nas configurações globais, e não nas seções: preset só muda o que é global.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.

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
  kit ao carrinho" (`addKit`, o padrão do componente), com a palavra "carrinho" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `carousel`, `faq`,
  `image-text`, `logos`, `multicolumn`, `perks`, `rich-text`, `testimonials`, `trust-bar` e `video`. As outras
  (`categories`, `collection`, `featured-collection`, `hero`, `newsletter` e `products`) ficaram de fora: listam
  outros produtos, levam para outras páginas da loja ou servem só à página inicial.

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
  seção do produto: sanfonas mínimas, o padrão, todas fechadas e só com o título, e acordeão ou abas, como na
  configuração global "Descrição, detalhes e entrega".
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** qualquer um: é o tema padrão, o ponto de partida de quem ainda não tem identidade visual.
- **Tom:** discreto e claro: o produto aparece, o tema não. Os textos falam com "você", em frases curtas e
  próximas ("Feito para durar, pensado para você", "Sem spam. Só o que vale a pena."), com o vocabulário neutro
  de qualquer loja ("produto", "carrinho").
- **Tipografia:** Inter nos títulos e no texto, sem serifa, neutra e muito legível em tela; títulos no peso 500,
  com as letras um pouco mais juntas (-0,02em), e rótulos em maiúsculas. O editor oferece ainda a Manrope
  (geométrica, mais redonda) e a Newsreader (serifada, para um ar editorial).
- **Cores:** off-white e grafite quentes: `--c-bg` quase branco, `--c-surface` areia clara, `--c-text` quase
  preto e `--c-border` bege. O acento (`--c-accent`) é um verde-pinho escuro, usado pouco: barra de aviso e o
  esquema "Acento". `--c-sale` vermelho e `--c-save` verde ficam no preço.
- **Formas e ritmo:** cantos suaves de 6px (`--radius`) no botão e nos cards, linhas de 1px e sombra só no que
  flutua (`--shadow`). Página de até 1320px; o espaço entre seções vai de 56 a 112px vezes `--space` (compacto,
  confortável ou amplo). Na rolagem, os blocos sobem de leve.
- **Variações:** cabeçalho em quatro arranjos, fixo e transparente sobre o banner; menu em gaveta ou tela cheia;
  carrinho em gaveta, janela ou sob o ícone; rodapé em colunas, centralizado ou com a marca grande; card
  simples, com borda ou com botão; galeria com miniaturas ao lado, embaixo ou em grade; filtros num painel, na
  lateral ou numa barra; banner principal com texto ao lado, sobre a imagem ou só a arte; categorias em
  cartões, com o nome sobre a foto ou em círculos.
- **Presets:** Claro (o padrão: Inter, cantos de 6px, card simples, cabeçalho em linha), Escuro (Manrope,
  botão em pílula, cantos de 12px, card com borda, cabeçalho mínimo e transparente, galeria em grade) e Areia
  (Newsreader nos títulos, cantos retos, botão em maiúsculas, mais espaço, card alto com botão, tudo centrado).
- **Fotos:** produto em fundo claro e liso, inteiro no card (o ajuste padrão não corta); banners em luz natural,
  com espaço para o texto ao lado, sem rostos identificáveis nem logos.
- **Evite:** dar ao padrão a cara de um segmento (fonte de efeito, cor forte, textura, vocabulário de nicho) e
  espalhar o acento por áreas grandes. A personalidade fica nos presets e nos temas de segmento.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768 e 1440 px de largura e nos três presets.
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
