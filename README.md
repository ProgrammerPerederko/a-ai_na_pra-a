# Açaí na Praça

Site de uma açaiteria em Senador Sá, CE. O cliente monta a tigela, vê os ingredientes caírem nela e envia o pedido pronto pelo WhatsApp.

**Situação:** amostra em aprovação com o cliente.

## O que tem

- Montagem da tigela com fotos, respeitando o limite de cremes, frutas e adicionais de cada tamanho
- Copos de sabores fixos
- Pedido pelo WhatsApp com entrega ou retirada, taxa por região, pagamento e troco
- Lembra os dados e repete o último pedido, tudo guardado só no aparelho do cliente
- Google Maps com a localização da loja

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada: é HTML, CSS e JavaScript puro.

## Onde mexer

| Arquivo | Para quê |
|---|---|
| `cardapio.js` | Preços (em centavos), sabores, telefone e taxa de entrega por região |
| `index.html` | Textos, estilos, endereço e mapa |
| `tigela.js` | Posição das fotos dentro da tigela |
| `site.js` | Pedido, mensagem do WhatsApp e telas |
| `i/` | Fotos dos ingredientes |

## Antes de valer de verdade

- [ ] Confirmar com a loja: endereço e horário
- [ ] Trocar as taxas de exemplo em `ENTREGA` e mudar `TAXA_EXEMPLO` para `false`, em `cardapio.js`
- [ ] Tirar "PEDIDO DE TESTE" da mensagem, em `site.js`
- [ ] Tirar a faixa "Amostra feita por" e a linha `noindex`, em `index.html`

## Direitos

A marca, o logo e as fotos dos cardápios pertencem à Açaí na Praça. Mapa de reserva (`mapa.webp`): © colaboradores do OpenStreetMap. Fontes: Lilita One, Kaushan Script e Nunito Sans, com licença SIL OFL.
