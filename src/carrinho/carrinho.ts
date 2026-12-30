import type { Produto } from '../dados/tipos';

export const QTD_MAXIMA = 10;
export const FRETE = 1990;
export const FRETE_GRATIS_A_PARTIR = 29900;

export interface Item {
  produtoId: string;
  cor: string;
  tamanho: string;
  qtd: number;
}

export type Acao =
  | { tipo: 'adicionar'; item: Item }
  | { tipo: 'alterar'; chave: string; qtd: number }
  | { tipo: 'remover'; chave: string }
  | { tipo: 'limpar' };

export const chaveDoItem = (i: Pick<Item, 'produtoId' | 'cor' | 'tamanho'>) => `${i.produtoId}|${i.cor}|${i.tamanho}`;

const limitar = (qtd: number) => Math.min(QTD_MAXIMA, Math.max(0, Math.trunc(qtd)));

export function carrinhoReducer(itens: Item[], acao: Acao): Item[] {
  switch (acao.tipo) {
    case 'adicionar': {
      const chave = chaveDoItem(acao.item);
      const existe = itens.some((i) => chaveDoItem(i) === chave);
      if (!existe) return [...itens, { ...acao.item, qtd: limitar(acao.item.qtd) }];
      return itens.map((i) => (chaveDoItem(i) === chave ? { ...i, qtd: limitar(i.qtd + acao.item.qtd) } : i));
    }
    case 'alterar': {
      const qtd = limitar(acao.qtd);
      if (qtd === 0) return itens.filter((i) => chaveDoItem(i) !== acao.chave);
      return itens.map((i) => (chaveDoItem(i) === acao.chave ? { ...i, qtd } : i));
    }
    case 'remover':
      return itens.filter((i) => chaveDoItem(i) !== acao.chave);
    case 'limpar':
      return [];
  }
}

export interface Resumo {
  quantidade: number;
  subtotal: number;
  frete: number;
  total: number;
}

export function resumir(itens: readonly Item[], catalogo: ReadonlyMap<string, Produto>): Resumo {
  let quantidade = 0;
  let subtotal = 0;
  for (const i of itens) {
    const p = catalogo.get(i.produtoId);
    if (!p) continue;
    quantidade += i.qtd;
    subtotal += p.preco * i.qtd;
  }
  const frete = subtotal === 0 || subtotal >= FRETE_GRATIS_A_PARTIR ? 0 : FRETE;
  return { quantidade, subtotal, frete, total: subtotal + frete };
}

const ehTexto = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length < 40;

/** Lê o carrinho guardado no navegador. O texto pode vir alterado, então tudo é conferido. */
export function lerCarrinho(texto: string | null, catalogo: ReadonlyMap<string, Produto>): Item[] {
  if (!texto) return [];
  let dados: unknown;
  try {
    dados = JSON.parse(texto);
  } catch {
    return [];
  }
  if (!Array.isArray(dados)) return [];
  let itens: Item[] = [];
  for (const d of dados as unknown[]) {
    if (typeof d !== 'object' || d === null) continue;
    const { produtoId, cor, tamanho, qtd } = d as Record<string, unknown>;
    if (!ehTexto(produtoId) || !ehTexto(cor) || !ehTexto(tamanho) || typeof qtd !== 'number' || !Number.isFinite(qtd)) continue;
    const produto = catalogo.get(produtoId);
    if (!produto || !produto.cores.some((c) => c.id === cor)) continue;
    if (!produto.tamanhos.includes(tamanho) || produto.esgotados.includes(tamanho)) continue;
    if (limitar(qtd) > 0) itens = carrinhoReducer(itens, { tipo: 'adicionar', item: { produtoId, cor, tamanho, qtd } });
  }
  return itens;
}
