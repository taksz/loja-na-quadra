import { describe, expect, it } from 'vitest';
import { TABELAS } from './medidas';
import { PRODUTOS } from './produtos';

describe('TABELAS de medidas', () => {
  it('cobre todos os tamanhos de cada roupa do catálogo', () => {
    for (const p of PRODUTOS) {
      const tabela = TABELAS[p.tipo];
      if (!tabela) continue;
      const nomes = tabela.linhas.map((l) => l.tamanho);
      for (const t of p.tamanhos) expect(nomes, `${p.id} ${t}`).toContain(t);
    }
  });

  it('tem faixas válidas e emendadas de um tamanho para o seguinte', () => {
    for (const tabela of Object.values(TABELAS)) {
      const medidas = [tabela.principal, ...(tabela.secundaria ? [tabela.secundaria] : [])];
      tabela.linhas.forEach((linha, i) => {
        expect(linha.altura.min).toBeLessThan(linha.altura.max);
        for (const m of medidas) {
          const faixa = linha.medidas[m];
          expect(faixa, `${linha.tamanho} ${m}`).toBeDefined();
          if (!faixa) continue;
          expect(faixa.min).toBeLessThan(faixa.max);
          const proxima = tabela.linhas[i + 1]?.medidas[m];
          if (proxima) expect(proxima.min, `${linha.tamanho} ${m}`).toBe(faixa.max);
        }
      });
    }
  });
});
