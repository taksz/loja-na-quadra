import { describe, expect, it } from 'vitest';
import type { Produto, TipoPeca } from '../dados/tipos';
import {
  CORPO_INICIAL,
  LIMITES,
  ajustarCorpo,
  avaliarTamanho,
  descreverRecomendacao,
  escolhaRecomendada,
  lerMedidas,
  recomendarTamanho,
  type Corpo,
} from './tamanho';

type Peca = Pick<Produto, 'tipo' | 'tamanhos' | 'esgotados'>;

const ROUPA = ['P', 'M', 'G', 'GG'];
const CALCA = ['38', '40', '42', '44', '46'];
const peca = (tipo: TipoPeca, tamanhos = ROUPA, esgotados: string[] = []): Peca => ({ tipo, tamanhos, esgotados });
const corpo = (parcial: Partial<Corpo>): Corpo => ({ ...CORPO_INICIAL, ...parcial });

describe('recomendarTamanho em peças de cima', () => {
  it('escolhe o tamanho cuja faixa contém o peito e lê cada medida', () => {
    const rec = recomendarTamanho(peca('camiseta'), corpo({ altura: 175, peito: 97, cintura: 84 }));
    expect(rec?.ideal.tamanho).toBe('M');
    expect(rec?.disponivel).toBe(true);
    expect(rec?.ideal.ajustes.map((a) => [a.medida, a.leitura])).toEqual([
      ['peito', 'certo'],
      ['cintura', 'certo'],
    ]);
    expect(rec?.ideal.comprimento).toBe('certo');
  });

  it('traz a faixa do tamanho junto com a medida do corpo', () => {
    const rec = recomendarTamanho(peca('moletom'), corpo({ peito: 97, cintura: 84 }));
    expect(rec?.ideal.ajustes[0]).toEqual({ medida: 'peito', corpo: 97, min: 94, max: 102, leitura: 'certo' });
  });

  it('no limite entre dois tamanhos fica com o maior', () => {
    const rec = recomendarTamanho(peca('camiseta'), corpo({ peito: 94, cintura: 80 }));
    expect(rec?.ideal.tamanho).toBe('M');
  });

  it('a cintura pesa menos que o peito e aparece como justa', () => {
    const rec = recomendarTamanho(peca('camiseta'), corpo({ peito: 97, cintura: 92 }));
    expect(rec?.ideal.tamanho).toBe('M');
    expect(rec?.ideal.ajustes[1]).toMatchObject({ medida: 'cintura', leitura: 'justo' });
  });

  it('fora da tabela usa o tamanho da ponta e avisa como fica', () => {
    const grande = recomendarTamanho(peca('regata'), corpo({ peito: 128, cintura: 104 }));
    expect(grande?.ideal.tamanho).toBe('GG');
    expect(grande?.ideal.ajustes[0]?.leitura).toBe('justo');

    const pequeno = recomendarTamanho(peca('regata'), corpo({ peito: 80, cintura: 66 }));
    expect(pequeno?.ideal.tamanho).toBe('P');
    expect(pequeno?.ideal.ajustes[0]?.leitura).toBe('folgado');
  });

  it('a altura muda só a leitura do comprimento', () => {
    const alto = recomendarTamanho(peca('camiseta'), corpo({ altura: 192, peito: 97, cintura: 84 }));
    expect(alto?.ideal.tamanho).toBe('M');
    expect(alto?.ideal.comprimento).toBe('curto');

    const baixo = recomendarTamanho(peca('camiseta'), corpo({ altura: 158, peito: 97, cintura: 84 }));
    expect(baixo?.ideal.comprimento).toBe('longo');
  });

  it('só considera os tamanhos que a peça tem', () => {
    const rec = recomendarTamanho(peca('camiseta', ['M', 'G']), corpo({ peito: 88, cintura: 76 }));
    expect(rec?.ideal.tamanho).toBe('M');
    expect(rec?.ideal.ajustes[0]?.leitura).toBe('folgado');
  });
});

describe('recomendarTamanho em peças de baixo', () => {
  it('usa a cintura e o quadril', () => {
    const rec = recomendarTamanho(peca('calca', CALCA), corpo({ altura: 175, cintura: 82, quadril: 101 }));
    expect(rec?.ideal.tamanho).toBe('42');
    expect(rec?.ideal.ajustes.map((a) => [a.medida, a.leitura])).toEqual([
      ['cintura', 'certo'],
      ['quadril', 'certo'],
    ]);
  });

  it('vale também para shorts', () => {
    const rec = recomendarTamanho(peca('shorts', CALCA), corpo({ cintura: 78, quadril: 98 }));
    expect(rec?.ideal.tamanho).toBe('40');
  });
});

describe('tamanho esgotado', () => {
  it('mantém o ideal e indica o disponível mais próximo', () => {
    const rec = recomendarTamanho(peca('camiseta', ROUPA, ['GG']), corpo({ peito: 115, cintura: 100 }));
    expect(rec?.ideal.tamanho).toBe('GG');
    expect(rec?.disponivel).toBe(false);
    expect(rec?.alternativa?.tamanho).toBe('G');
    expect(rec && escolhaRecomendada(rec)).toBe('G');
  });

  it('sem nenhum tamanho disponível não sugere escolha', () => {
    const rec = recomendarTamanho(peca('camiseta', ROUPA, ROUPA), corpo({ peito: 97 }));
    expect(rec?.alternativa).toBeNull();
    expect(rec && escolhaRecomendada(rec)).toBeNull();
  });

  it('com o ideal disponível a escolha é o próprio ideal', () => {
    const rec = recomendarTamanho(peca('camiseta'), corpo({ peito: 97 }));
    expect(rec && escolhaRecomendada(rec)).toBe('M');
  });
});

describe('avaliarTamanho', () => {
  it('lê como um tamanho escolhido fica no corpo', () => {
    const av = avaliarTamanho(peca('camiseta'), corpo({ peito: 97, cintura: 84, altura: 175 }), 'G');
    expect(av?.tamanho).toBe('G');
    expect(av?.ajustes.map((a) => a.leitura)).toEqual(['folgado', 'folgado']);
    expect(av?.comprimento).toBe('certo');
  });

  it('devolve null para tamanho que não está na tabela ou peça sem tabela', () => {
    expect(avaliarTamanho(peca('camiseta'), CORPO_INICIAL, 'XG')).toBeNull();
    expect(avaliarTamanho(peca('camiseta', ['M']), CORPO_INICIAL, 'G')).toBeNull();
    expect(avaliarTamanho(peca('bone', ['Único']), CORPO_INICIAL, 'Único')).toBeNull();
  });
});

describe('peças sem tabela', () => {
  it('não recomenda para acessórios', () => {
    expect(recomendarTamanho(peca('bone', ['Único']), CORPO_INICIAL)).toBeNull();
    expect(recomendarTamanho(peca('tenis', ['39', '40']), CORPO_INICIAL)).toBeNull();
    expect(recomendarTamanho(peca('oculos', ['Único']), CORPO_INICIAL)).toBeNull();
  });

  it('não recomenda quando nenhum tamanho da peça está na tabela', () => {
    expect(recomendarTamanho(peca('camiseta', ['XG']), CORPO_INICIAL)).toBeNull();
  });
});

describe('descreverRecomendacao', () => {
  const texto = (p: Peca, c: Partial<Corpo>) => {
    const rec = recomendarTamanho(p, corpo(c));
    if (!rec) throw new Error('sem recomendação');
    return descreverRecomendacao(rec);
  };

  it('junta as medidas com a mesma leitura', () => {
    expect(texto(peca('camiseta'), { peito: 97, cintura: 84, altura: 175 })).toBe(
      'Tamanho recomendado: M. Fica certo no peito e na cintura.',
    );
  });

  it('separa leituras diferentes', () => {
    expect(texto(peca('camiseta'), { peito: 97, cintura: 92, altura: 175 })).toBe(
      'Tamanho recomendado: M. Fica certo no peito e justo na cintura.',
    );
  });

  it('avisa sobre o comprimento', () => {
    expect(texto(peca('calca', CALCA), { cintura: 82, quadril: 101, altura: 190 })).toBe(
      'Tamanho recomendado: 42. Fica certo na cintura e no quadril. O comprimento pode ficar curto.',
    );
  });

  it('explica o esgotado e descreve a alternativa', () => {
    expect(texto(peca('camiseta', ROUPA, ['GG']), { peito: 115, cintura: 100, altura: 182 })).toBe(
      'O ideal seria o GG, que está esgotado. O G está disponível e fica justo no peito e na cintura.',
    );
  });

  it('avisa quando todos os tamanhos acabaram', () => {
    expect(texto(peca('camiseta', ROUPA, ROUPA), { peito: 97, cintura: 84 })).toBe(
      'O ideal seria o M, mas todos os tamanhos estão esgotados.',
    );
  });
});

describe('medidas do corpo', () => {
  it('arredonda e prende cada medida aos limites dos controles', () => {
    expect(ajustarCorpo({ altura: 250, peito: 50, cintura: 84.6, quadril: 101.2 })).toEqual({
      altura: LIMITES.altura.max,
      peito: LIMITES.peito.min,
      cintura: 85,
      quadril: 101,
    });
  });

  it('troca valores inválidos pelos iniciais', () => {
    expect(ajustarCorpo({ altura: 'alto', peito: Number.NaN, cintura: null })).toEqual(CORPO_INICIAL);
    expect(ajustarCorpo([170, 90])).toEqual(CORPO_INICIAL);
    expect(ajustarCorpo(42)).toEqual(CORPO_INICIAL);
  });

  it('as medidas iniciais já estão dentro dos limites', () => {
    expect(ajustarCorpo(CORPO_INICIAL)).toEqual(CORPO_INICIAL);
  });

  it('lê as medidas salvas e ignora texto corrompido', () => {
    expect(lerMedidas(null)).toEqual(CORPO_INICIAL);
    expect(lerMedidas('{quebrado')).toEqual(CORPO_INICIAL);
    expect(lerMedidas(JSON.stringify({ altura: 168, peito: 92, cintura: 78, quadril: 96 }))).toEqual({
      altura: 168,
      peito: 92,
      cintura: 78,
      quadril: 96,
    });
  });
});
