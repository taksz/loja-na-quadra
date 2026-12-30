import { TABELAS, type LinhaMedidas, type Medida, type TabelaMedidas } from '../dados/medidas';
import type { Produto } from '../dados/tipos';

export interface Corpo {
  altura: number;
  peito: number;
  cintura: number;
  quadril: number;
}

/** Limites dos controles do provador, em centímetros. */
export const LIMITES: Readonly<Record<keyof Corpo, { min: number; max: number; passo: number }>> = {
  altura: { min: 150, max: 200, passo: 1 },
  peito: { min: 76, max: 130, passo: 1 },
  cintura: { min: 60, max: 120, passo: 1 },
  quadril: { min: 80, max: 130, passo: 1 },
};

export const CORPO_INICIAL: Readonly<Corpo> = { altura: 175, peito: 98, cintura: 84, quadril: 100 };

export type Leitura = 'folgado' | 'certo' | 'justo';
export type Comprimento = 'curto' | 'certo' | 'longo';

export interface Ajuste {
  medida: Medida;
  corpo: number;
  min: number;
  max: number;
  leitura: Leitura;
}

export interface Avaliacao {
  tamanho: string;
  ajustes: Ajuste[];
  comprimento: Comprimento;
}

export interface Recomendacao {
  /** Tamanho que melhor veste, mesmo esgotado. */
  ideal: Avaliacao;
  disponivel: boolean;
  /** Tamanho disponível mais próximo, quando o ideal está esgotado. */
  alternativa: Avaliacao | null;
}

type Peca = Pick<Produto, 'tipo' | 'tamanhos' | 'esgotados'>;

const PESO_SECUNDARIA = 0.5;

const distancia = (valor: number, min: number, max: number) => Math.max(0, min - valor, valor - max);

function medidasDa(tabela: TabelaMedidas): Medida[] {
  return tabela.secundaria ? [tabela.principal, tabela.secundaria] : [tabela.principal];
}

/** Quanto o corpo fica fora das faixas do tamanho. Zero é encaixe perfeito. */
function pontuar(linha: LinhaMedidas, tabela: TabelaMedidas, corpo: Corpo): number {
  return medidasDa(tabela).reduce((soma, m, i) => {
    const faixa = linha.medidas[m];
    if (!faixa) return soma;
    return soma + distancia(corpo[m], faixa.min, faixa.max) * (i === 0 ? 1 : PESO_SECUNDARIA);
  }, 0);
}

/** Menor pontuação vence; empate fica com o maior tamanho (a linha que vem depois). */
function melhor(linhas: readonly LinhaMedidas[], tabela: TabelaMedidas, corpo: Corpo): LinhaMedidas | null {
  let escolhida: LinhaMedidas | null = null;
  let menor = Infinity;
  for (const linha of linhas) {
    const pontos = pontuar(linha, tabela, corpo);
    if (pontos <= menor) {
      menor = pontos;
      escolhida = linha;
    }
  }
  return escolhida;
}

function avaliar(linha: LinhaMedidas, tabela: TabelaMedidas, corpo: Corpo): Avaliacao {
  const ajustes: Ajuste[] = [];
  for (const m of medidasDa(tabela)) {
    const faixa = linha.medidas[m];
    if (!faixa) continue;
    const valor = corpo[m];
    const leitura: Leitura = valor < faixa.min ? 'folgado' : valor > faixa.max ? 'justo' : 'certo';
    ajustes.push({ medida: m, corpo: valor, min: faixa.min, max: faixa.max, leitura });
  }
  const { altura } = linha;
  const comprimento: Comprimento = corpo.altura > altura.max ? 'curto' : corpo.altura < altura.min ? 'longo' : 'certo';
  return { tamanho: linha.tamanho, ajustes, comprimento };
}

/** Recomenda o tamanho da peça para o corpo. Devolve null para peças sem tabela (acessórios). */
export function recomendarTamanho(peca: Peca, corpo: Corpo): Recomendacao | null {
  const tabela = TABELAS[peca.tipo];
  if (!tabela) return null;
  const linhas = tabela.linhas.filter((l) => peca.tamanhos.includes(l.tamanho));
  const ideal = melhor(linhas, tabela, corpo);
  if (!ideal) return null;

  const disponivel = !peca.esgotados.includes(ideal.tamanho);
  const restantes = linhas.filter((l) => !peca.esgotados.includes(l.tamanho));
  const alternativa = disponivel ? null : melhor(restantes, tabela, corpo);
  return {
    ideal: avaliar(ideal, tabela, corpo),
    disponivel,
    alternativa: alternativa ? avaliar(alternativa, tabela, corpo) : null,
  };
}

/** Como um tamanho escolhido fica no corpo. Null se a peça não tem tabela ou não tem esse tamanho. */
export function avaliarTamanho(peca: Peca, corpo: Corpo, tamanho: string): Avaliacao | null {
  const tabela = TABELAS[peca.tipo];
  const linha = peca.tamanhos.includes(tamanho) ? tabela?.linhas.find((l) => l.tamanho === tamanho) : undefined;
  return tabela && linha ? avaliar(linha, tabela, corpo) : null;
}

/** Tamanho que o botão "Usar este tamanho" deve selecionar. */
export function escolhaRecomendada(rec: Recomendacao): string | null {
  return rec.disponivel ? rec.ideal.tamanho : (rec.alternativa?.tamanho ?? null);
}

const LUGAR: Record<Medida, string> = { peito: 'no peito', cintura: 'na cintura', quadril: 'no quadril' };

const juntar = (partes: string[]) =>
  partes.length <= 1 ? (partes[0] ?? '') : `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1] ?? ''}`;

/** "certo no peito e na cintura", "certo no peito e justo na cintura". */
function comoFica(ajustes: readonly Ajuste[]): string {
  const grupos = new Map<Leitura, string[]>();
  for (const a of ajustes) grupos.set(a.leitura, [...(grupos.get(a.leitura) ?? []), LUGAR[a.medida]]);
  return juntar([...grupos].map(([leitura, lugares]) => `${leitura} ${juntar(lugares)}`));
}

const NOTA_COMPRIMENTO: Record<Comprimento, string> = {
  certo: '',
  curto: ' O comprimento pode ficar curto.',
  longo: ' O comprimento pode ficar longo.',
};

/** Frase da recomendação para a tela e para o aviso de leitor de tela. */
export function descreverRecomendacao(rec: Recomendacao): string {
  const { ideal, alternativa } = rec;
  if (rec.disponivel) {
    return `Tamanho recomendado: ${ideal.tamanho}. Fica ${comoFica(ideal.ajustes)}.${NOTA_COMPRIMENTO[ideal.comprimento]}`;
  }
  if (!alternativa) return `O ideal seria o ${ideal.tamanho}, mas todos os tamanhos estão esgotados.`;
  return (
    `O ideal seria o ${ideal.tamanho}, que está esgotado. ` +
    `O ${alternativa.tamanho} está disponível e fica ${comoFica(alternativa.ajustes)}.` +
    NOTA_COMPRIMENTO[alternativa.comprimento]
  );
}

const ehObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Valida medidas vindas de fora: arredonda, prende aos limites e troca o inválido pelo inicial. */
export function ajustarCorpo(valor: unknown): Corpo {
  const fonte = ehObjeto(valor) ? valor : {};
  const corpo: Corpo = { ...CORPO_INICIAL };
  for (const chave of Object.keys(LIMITES) as (keyof Corpo)[]) {
    const v = fonte[chave];
    if (typeof v !== 'number' || !Number.isFinite(v)) continue;
    const { min, max } = LIMITES[chave];
    corpo[chave] = Math.min(max, Math.max(min, Math.round(v)));
  }
  return corpo;
}

/** Lê as medidas salvas no navegador. Texto ausente ou corrompido volta para as iniciais. */
export function lerMedidas(texto: string | null): Corpo {
  if (!texto) return { ...CORPO_INICIAL };
  try {
    return ajustarCorpo(JSON.parse(texto));
  } catch {
    return { ...CORPO_INICIAL };
  }
}
