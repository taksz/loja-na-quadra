import { describe, expect, it } from 'vitest';
import type { Produto } from '../dados/tipos';
import { carrinhoReducer, chaveDoItem, lerCarrinho, QTD_MAXIMA, resumir, type Item } from './carrinho';

const camiseta = { id: 'cam', preco: 12900, cores: [{ id: 'preto', nome: 'Preto', hex: '#222' }], tamanhos: ['M', 'G', 'GG', 'P'], esgotados: ['P'] } as unknown as Produto;
const moletom = { id: 'mol', preco: 32900 } as Produto;
const catalogo = new Map([camiseta, moletom].map((p) => [p.id, p]));
const item = (o: Partial<Item> = {}): Item => ({ produtoId: 'cam', cor: 'preto', tamanho: 'M', qtd: 1, ...o });

describe('carrinhoReducer', () => {
  it('soma a quantidade quando produto, cor e tamanho são iguais', () => {
    const s = carrinhoReducer([item()], { tipo: 'adicionar', item: item({ qtd: 2 }) });
    expect(s).toEqual([item({ qtd: 3 })]);
  });

  it('cria outra linha para outro tamanho', () => {
    const s = carrinhoReducer([item()], { tipo: 'adicionar', item: item({ tamanho: 'G' }) });
    expect(s).toHaveLength(2);
  });

  it('não passa da quantidade máxima', () => {
    const s = carrinhoReducer([item({ qtd: QTD_MAXIMA })], { tipo: 'adicionar', item: item() });
    expect(s[0].qtd).toBe(QTD_MAXIMA);
  });

  it('altera a quantidade e remove quando chega a zero', () => {
    const chave = chaveDoItem(item());
    expect(carrinhoReducer([item()], { tipo: 'alterar', chave, qtd: 4 })[0].qtd).toBe(4);
    expect(carrinhoReducer([item()], { tipo: 'alterar', chave, qtd: 0 })).toEqual([]);
  });

  it('remove um item e limpa tudo', () => {
    const dois = [item(), item({ produtoId: 'mol' })];
    expect(carrinhoReducer(dois, { tipo: 'remover', chave: chaveDoItem(item()) })).toEqual([item({ produtoId: 'mol' })]);
    expect(carrinhoReducer(dois, { tipo: 'limpar' })).toEqual([]);
  });
});

describe('resumir', () => {
  it('conta peças e soma o subtotal em centavos', () => {
    const r = resumir([item({ qtd: 2 }), item({ produtoId: 'mol' })], catalogo);
    expect(r.quantidade).toBe(3);
    expect(r.subtotal).toBe(2 * 12900 + 32900);
  });

  it('cobra frete abaixo de R$ 299 e dá frete grátis a partir disso', () => {
    expect(resumir([item()], catalogo).frete).toBe(1990);
    expect(resumir([item({ produtoId: 'mol' })], catalogo).frete).toBe(0);
    expect(resumir([], catalogo).frete).toBe(0);
  });

  it('ignora item de produto que saiu do catálogo', () => {
    expect(resumir([item({ produtoId: 'sumiu' })], catalogo).subtotal).toBe(0);
  });
});

describe('lerCarrinho', () => {
  it('devolve vazio para texto ausente ou inválido', () => {
    expect(lerCarrinho(null, catalogo)).toEqual([]);
    expect(lerCarrinho('{quebrado', catalogo)).toEqual([]);
    expect(lerCarrinho('{"a":1}', catalogo)).toEqual([]);
  });

  it('descarta itens malformados, de produto inexistente ou com quantidade ruim', () => {
    const salvo = JSON.stringify([
      item(),
      item({ produtoId: 'sumiu' }),
      { ...item(), qtd: 'muitas' },
      item({ tamanho: 'G', qtd: 0 }),
      item({ tamanho: 'GG', qtd: 99 }),
      item({ cor: 'rosa' }),
      item({ tamanho: 'XG' }),
      null,
    ]);
    expect(lerCarrinho(salvo, catalogo)).toEqual([item(), item({ tamanho: 'GG', qtd: QTD_MAXIMA })]);
  });

  it('junta itens repetidos e descarta tamanho esgotado', () => {
    const salvo = JSON.stringify([item({ qtd: 6 }), item({ qtd: 7 }), item({ tamanho: 'P' })]);
    expect(lerCarrinho(salvo, catalogo)).toEqual([item({ qtd: QTD_MAXIMA })]);
  });
});
