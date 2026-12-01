# Banners de demonstração

Banners da loja de demonstração do Semplice, que servem também para divulgar o tema. O texto já vem na
imagem, nas fontes e nas cores do tema, e é de exemplo, sem marca real, como os preços e os descontos. Esta
pasta fica fora de `public/` e não vai no pacote do tema.

## Principais

Para o banner principal no layout "Só a arte", de ponta a ponta. Cada um tem a versão de computador
(2400×1000) e a de celular (1080×1440), que o banner usa abaixo de 700 px.

- `principal-1`: lançamento da coleção Essenciais.
- `principal-2`: calçados em couro, a partir de R$ 349.
- `principal-3`: sale de fim de temporada, até 40% off.
- `principal-4`: presentes, com embalagem sem custo.
- `principal-5`: institucional, com a garantia de um ano.

## Secundários

Para a seção de banners promocionais, no meio da página inicial.

- `secundario-1`, `secundario-2` e `secundario-3` (1200×1200): bolsas, calçados e acessórios, lado a lado
  em duas ou três colunas.
- `secundario-4`: o cupom de primeira compra, sozinho e de ponta a ponta, em 2400×800 no computador e
  1080×1080 no celular.

## Como refazer

O `banners.html` monta todos. Aberto direto, mostra os banners reduzidos; com `#<nome>` no endereço, só
aquele, no tamanho real. As fotos não ficam no repositório: baixe cada uma pela origem listada no
[CREDITS.md](CREDITS.md) e salve em `fotos/`, com o nome de lá. Depois, exporte pelo Chrome sem janela, no
tamanho do banner, e converta para webp:

```console
$ chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=8000 \
    --window-size=2400,1000 --screenshot=principal-1-computador.png "file://$PWD/banners.html#principal-1-computador"
$ cwebp -q 82 principal-1-computador.png -o principal-1-computador.webp
```
