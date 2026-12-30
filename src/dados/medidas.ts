import type { TipoPeca } from './tipos';

/** Medidas de contorno do corpo, em centímetros. */
export type Medida = 'peito' | 'cintura' | 'quadril';

/** Faixa fechada: min e max valem para o tamanho. No limite entre dois, vence o maior. */
export interface Faixa {
  min: number;
  max: number;
}

export interface LinhaMedidas {
  tamanho: string;
  medidas: Partial<Record<Medida, Faixa>>;
  /** Altura em que o comprimento da peça cai bem. Não muda o tamanho, só a leitura do comprimento. */
  altura: Faixa;
}

export interface TabelaMedidas {
  /** Medida que decide o tamanho. */
  principal: Medida;
  /** Medida que pesa metade e desempata. */
  secundaria?: Medida;
  linhas: readonly LinhaMedidas[];
}

const SUPERIOR: TabelaMedidas = {
  principal: 'peito',
  secundaria: 'cintura',
  linhas: [
    { tamanho: 'P', medidas: { peito: { min: 86, max: 94 }, cintura: { min: 70, max: 80 } }, altura: { min: 158, max: 170 } },
    { tamanho: 'M', medidas: { peito: { min: 94, max: 102 }, cintura: { min: 80, max: 88 } }, altura: { min: 166, max: 178 } },
    { tamanho: 'G', medidas: { peito: { min: 102, max: 110 }, cintura: { min: 88, max: 96 } }, altura: { min: 172, max: 184 } },
    { tamanho: 'GG', medidas: { peito: { min: 110, max: 120 }, cintura: { min: 96, max: 106 } }, altura: { min: 178, max: 192 } },
  ],
};

const INFERIOR: TabelaMedidas = {
  principal: 'cintura',
  secundaria: 'quadril',
  linhas: [
    { tamanho: '38', medidas: { cintura: { min: 72, max: 76 }, quadril: { min: 92, max: 96 } }, altura: { min: 160, max: 176 } },
    { tamanho: '40', medidas: { cintura: { min: 76, max: 80 }, quadril: { min: 96, max: 100 } }, altura: { min: 162, max: 178 } },
    { tamanho: '42', medidas: { cintura: { min: 80, max: 84 }, quadril: { min: 100, max: 104 } }, altura: { min: 164, max: 180 } },
    { tamanho: '44', medidas: { cintura: { min: 84, max: 88 }, quadril: { min: 104, max: 108 } }, altura: { min: 166, max: 184 } },
    { tamanho: '46', medidas: { cintura: { min: 88, max: 94 }, quadril: { min: 108, max: 114 } }, altura: { min: 168, max: 188 } },
  ],
};

/** Tabela de medidas do corpo por tipo de peça. Acessórios não têm. */
export const TABELAS: Partial<Record<TipoPeca, TabelaMedidas>> = {
  camiseta: SUPERIOR,
  regata: SUPERIOR,
  moletom: SUPERIOR,
  calca: INFERIOR,
  shorts: INFERIOR,
};
