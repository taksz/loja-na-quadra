import { describe, expect, it } from 'vitest';
import type { Produto } from '../dados/tipos';
import { filtrarProdutos, normalizar } from './filtros';

const base = { tipo: 'camiseta', marca: 'Nike', tamanhos: ['P', 'M'], esgotados: [], fotos: [], descricao: '', detalhes: [], destaque: false } as const;
const lista: Produto[] = [
  { ...base, id: 'a', nome: 'Camiseta Eixão', categoria: 'camisetas', preco: 12900, chegada: '2026-10-01', cores: [{ id: 'preto', nome: 'Preto', hex: '#222' }] },
  { ...base, id: 'b', nome: 'Moletom Cerrado', categoria: 'moletons', tipo: 'moletom', marca: 'Adidas', preco: 32900, chegada: '2026-12-01', destaque: true, cores: [{ id: 'oliva', nome: 'Oliva', hex: '#555' }] },
  { ...base, id: 'c', nome: 'Calça Cargo W3', categoria: 'calcas', tipo: 'calca', preco: 25900, chegada: '2026-11-15', cores: [{ id: 'areia', nome: 'Areia', hex: '#ccc' }] },
];
const padrao = { categoria: 'todas', marca: 'todas', busca: '', ordem: 'relevancia' } as const;
const ids = (p: Produto[]) => p.map((x) => x.id);

describe('normalizar', () => {
  it('tira acento, caixa e espaços das pontas', () => {
    expect(normalizar('  EIXÃO ')).toBe('eixao');
  });
});

describe('filtrarProdutos', () => {
  it('filtra por categoria', () => {
    expect(ids(filtrarProdutos(lista, { ...padrao, categoria: 'moletons' }))).toEqual(['b']);
  });

  it('filtra por marca e busca pelo nome da marca', () => {
    expect(ids(filtrarProdutos(lista, { ...padrao, marca: 'Adidas' }))).toEqual(['b']);
    expect(ids(filtrarProdutos(lista, { ...padrao, busca: 'adidas' }))).toEqual(['b']);
  });

  it('busca no nome sem ligar para acento', () => {
    expect(ids(filtrarProdutos(lista, { ...padrao, busca: 'eixao' }))).toEqual(['a']);
  });

  it('busca também pelo nome da cor e da categoria', () => {
    expect(ids(filtrarProdutos(lista, { ...padrao, busca: 'oliva' }))).toEqual(['b']);
    expect(ids(filtrarProdutos(lista, { ...padrao, busca: 'calças' }))).toEqual(['c']);
  });

  it('exige todas as palavras da busca', () => {
    expect(ids(filtrarProdutos(lista, { ...padrao, busca: 'moletom areia' }))).toEqual([]);
  });

  it('relevância põe os destaques na frente e mantém o resto na ordem original', () => {
    expect(ids(filtrarProdutos(lista, padrao))).toEqual(['b', 'a', 'c']);
  });

  it('ordena por preço, novidade e nome', () => {
    expect(ids(filtrarProdutos(lista, { ...padrao, ordem: 'menor-preco' }))).toEqual(['a', 'c', 'b']);
    expect(ids(filtrarProdutos(lista, { ...padrao, ordem: 'maior-preco' }))).toEqual(['b', 'c', 'a']);
    expect(ids(filtrarProdutos(lista, { ...padrao, ordem: 'novidades' }))).toEqual(['b', 'c', 'a']);
    expect(ids(filtrarProdutos(lista, { ...padrao, ordem: 'nome' }))).toEqual(['c', 'a', 'b']);
  });

  it('não altera a lista recebida', () => {
    const copia = [...lista];
    filtrarProdutos(lista, { ...padrao, ordem: 'maior-preco' });
    expect(lista).toEqual(copia);
  });
});
