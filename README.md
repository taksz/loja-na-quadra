# Quadra

Loja online fictícia de streetwear multimarca em Brasília: Nike, Adidas, Jordan, The North Face, Tommy Hilfiger, New Balance, Oakley e uma linha própria. Projeto de portfólio: nada é vendido, nenhum dado sai do navegador e as marcas citadas pertencem aos seus donos.

Site no ar: https://taksz.github.io/loja-na-quadra/

## O que tem

- Hero editorial com foto de campanha, fileira de marcas (filtra o catálogo) e trilho de lançamentos com rolagem lateral
- Categorias (camisetas, moletons e jaquetas, calças, tênis, acessórios), vitrine de mais pedidos e catálogo com filtro por categoria e marca, busca sem acento e ordenação
- Modal de produto com galeria que muda com a cor, seletor de cor e tamanho, com tamanhos esgotados
- Tamanho pelas medidas nas roupas: altura, peito, cintura e quadril dão o tamanho recomendado, dizem se cada medida fica folgada, certa ou justa, e o botão "Usar este tamanho" marca o recomendado. As medidas ficam salvas no navegador
- Sacola lateral com quantidade, subtotal e barra de frete grátis, salva no `localStorage`
- Checkout simulado com validação e tela de pedido
- Visual escuro, preto com verde-limão, e animações sempre ligadas: linhas de quadra se desenhando no hero, título subindo palavra por palavra, selo girando, letreiro das marcas correndo, fotos e títulos revelados na rolagem, paralaxe leve, foto do cartão virando a foto do modal (View Transitions) e peça voando até a sacola. O botão "Pausar animações" no rodapé para tudo e fica salvo

## Stack

Vite, React 19, TypeScript, Vitest e Testing Library, ESLint. CSS próprio com tokens. Fontes Bricolage Grotesque e JetBrains Mono (variáveis).

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run lint
npm run build    # gera dist/ com base /loja-na-quadra/ para o GitHub Pages
```

## Estrutura

```
src/
  dados/        produtos e marcas, fotos por cor, créditos, categorias, tabela de medidas, tipos, preço
  catalogo/     filtro por categoria e marca, busca e ordenação (com testes)
  carrinho/     reducer, leitura segura do localStorage, provider
  checkout/     validação do formulário
  provador/     tamanho recomendado pelas medidas (com testes) e painel de medidas
  ganchos/      useDialogo (dialog nativo) e movimento (revelar fotos, voo até a sacola)
  componentes/  Header, Hero, Marcas, Faixa, Lancamentos, Categorias, Destaques, Catalogo, ModalProduto,
                GavetaCarrinho, Checkout, Rodape, BotaoMovimento, Foto, Icones, Logo
public/
  fotos/        fotos do Unsplash em WebP (960 e 480 px)
```

## Créditos

- Fotos: Unsplash (licença Unsplash), com os fotógrafos listados no rodapé do site

## Fora do escopo

Backend, CMS, login, pagamento real, estoque real, frete por CEP e e-mail de pedido. As faixas de medida são de demonstração, não de uma modelagem real.
