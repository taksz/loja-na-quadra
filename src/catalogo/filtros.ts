import { nomeDaCategoria } from '../dados/categorias';
import type { Categoria, Produto } from '../dados/tipos';

export type Ordem = 'relevancia' | 'menor-preco' | 'maior-preco' | 'novidades' | 'nome';

export const ORDENS: { id: Ordem; nome: string }[] = [
  { id: 'relevancia', nome: 'Relevância' },
  { id: 'novidades', nome: 'Novidades' },
  { id: 'menor-preco', nome: 'Menor preço' },
  { id: 'maior-preco', nome: 'Maior preço' },
  { id: 'nome', nome: 'Nome (A a Z)' },
];

export interface Filtro {
  categoria: Categoria | 'todas';
  /** Nome da marca, ou 'todas'. */
  marca: string;
  busca: string;
  ordem: Ordem;
}

export const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

const textoDeBusca = (p: Produto) =>
  normalizar([p.nome, p.marca, nomeDaCategoria(p.categoria), ...p.cores.map((c) => c.nome)].join(' '));

const comparadores: Record<Exclude<Ordem, 'relevancia'>, (a: Produto, b: Produto) => number> = {
  'menor-preco': (a, b) => a.preco - b.preco,
  'maior-preco': (a, b) => b.preco - a.preco,
  novidades: (a, b) => b.chegada.localeCompare(a.chegada),
  nome: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR'),
};

export function filtrarProdutos(produtos: readonly Produto[], filtro: Filtro): Produto[] {
  const palavras = normalizar(filtro.busca).split(/\s+/).filter(Boolean);
  const achados = produtos.filter((p) => {
    if (filtro.categoria !== 'todas' && p.categoria !== filtro.categoria) return false;
    if (filtro.marca !== 'todas' && p.marca !== filtro.marca) return false;
    const texto = textoDeBusca(p);
    return palavras.every((w) => texto.includes(w));
  });
  // sort é estável: na relevância, só os destaques sobem.
  const comparar =
    filtro.ordem === 'relevancia' ? (a: Produto, b: Produto) => Number(b.destaque) - Number(a.destaque) : comparadores[filtro.ordem];
  return achados.sort(comparar);
}
