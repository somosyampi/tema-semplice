# Semplice

O tema padrão da vitrine nova da Yampi: discreto, claro e com as fotos em primeiro plano, para lojas de
qualquer segmento. São as seções, os modelos de página e os componentes que desenham as páginas da loja.

## Usar numa loja

Instale o Semplice pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Seções:** banner principal (texto ao lado, texto sobre a imagem ou só a arte), banners promocionais,
  carrossel de imagens, vitrine de coleção, produtos em destaque, lista de categorias, imagem com texto,
  texto, depoimentos, perguntas frequentes, benefícios e vídeo.
- **Seções próprias:** barra de confiança, coleção com imagem ao lado, colunas com ícones, chamada para
  novidades (um link, sem formulário) e faixa de logos de marcas.
- **Em cada seção:** esquema de cores (fundo, superfície, acento ou contraste), espaço em volta e as
  variantes de layout dela.
- **Estilos para escolher:** cabeçalho em quatro (logo à esquerda e menu na linha; logo no centro e menu
  embaixo; menu à esquerda e logo no centro; mínimo, com o menu na gaveta), fixo ao rolar e transparente
  sobre o banner; menu em gaveta lateral ou em tela cheia; carrinho em gaveta, janela no centro ou sob o
  ícone; rodapé em colunas, centralizado ou com a marca grande; card simples, com borda ou com botão; fotos
  do produto com miniaturas ao lado, embaixo ou em grade, e as informações em acordeão ou em abas; filtros
  num painel, na lateral ou numa barra no topo.
- **Configurações globais:** cores, botões, cabeçalho, rodapé e barra de aviso; fontes, tamanho, peso e
  letras dos títulos e do texto; largura, espaçamento, cantos e animações; o card de produto (formato da
  foto, segunda foto ao passar o mouse, selos, nota e compra rápida); logo e carrinho.
- **Presets:** Claro (o padrão), Escuro e Areia, cada um com as cores, as fontes e os estilos de um tema
  completo.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes e os ícones.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Inter](https://fonts.google.com/specimen/Inter), de Rasmus Andersson.
- [Manrope](https://fonts.google.com/specimen/Manrope), de Mikhail Sharanda.
- [Newsreader](https://fonts.google.com/specimen/Newsreader), da Production Type.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
