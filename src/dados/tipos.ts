export type Categoria = 'camisetas' | 'moletons' | 'calcas' | 'tenis' | 'acessorios';
export type TipoPeca = 'camiseta' | 'regata' | 'moletom' | 'calca' | 'shorts' | 'tenis' | 'bone' | 'oculos';

export interface Cor {
  id: string;
  nome: string;
  hex: string;
}

export interface Foto {
  /** Nome do arquivo em public/fotos, sem extensão. Existe também a versão "-p" com 480 px. */
  arquivo: string;
  alt: string;
  largura: number;
  altura: number;
  /** Cor da peça na foto. Sem cor, a foto vale para todas. */
  cor?: string;
  /** object-position para enquadrar a peça no recorte do cartão. */
  foco?: string;
}

export interface Produto {
  id: string;
  nome: string;
  marca: string;
  categoria: Categoria;
  tipo: TipoPeca;
  /** Preço em centavos, para não somar com erro de ponto flutuante. */
  preco: number;
  precoAntigo?: number;
  cores: readonly Cor[];
  tamanhos: readonly string[];
  esgotados: readonly string[];
  fotos: readonly Foto[];
  descricao: string;
  detalhes: readonly string[];
  destaque: boolean;
  /** Data de entrada na loja (AAAA-MM-DD), usada em "novidades". */
  chegada: string;
}
