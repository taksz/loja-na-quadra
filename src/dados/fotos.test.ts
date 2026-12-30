import { describe, expect, it } from 'vitest';
import { fotosDaCor } from './fotos';
import type { Foto, Produto } from './tipos';

const f = (arquivo: string, cor?: string): Foto => ({ arquivo, alt: arquivo, largura: 960, altura: 1200, cor });
const produto = (fotos: Foto[]) => ({ fotos }) as unknown as Produto;

describe('fotosDaCor', () => {
  it('mostra primeiro as fotos da cor escolhida e depois as que valem para todas', () => {
    const p = produto([f('geral'), f('preta-1', 'preto'), f('cafe', 'cafe'), f('preta-2', 'preto')]);
    expect(fotosDaCor(p, 'preto').map((x) => x.arquivo)).toEqual(['preta-1', 'preta-2', 'geral']);
    expect(fotosDaCor(p, 'cafe').map((x) => x.arquivo)).toEqual(['cafe', 'geral']);
  });

  it('volta para todas as fotos quando nenhuma serve para a cor', () => {
    const p = produto([f('preta', 'preto')]);
    expect(fotosDaCor(p, 'off').map((x) => x.arquivo)).toEqual(['preta']);
  });
});
