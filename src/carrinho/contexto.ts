import { createContext, useContext } from 'react';
import type { Acao, Item, Resumo } from './carrinho';

export interface ValorCarrinho {
  itens: Item[];
  resumo: Resumo;
  despachar: (acao: Acao) => void;
  aberto: boolean;
  abrir: () => void;
  fechar: () => void;
  /** Frase lida pelo leitor de tela depois de cada mudança; o id muda a cada aviso. */
  aviso: { texto: string; id: number };
}

export const ContextoCarrinho = createContext<ValorCarrinho | null>(null);

export function useCarrinho() {
  const v = useContext(ContextoCarrinho);
  if (!v) throw new Error('useCarrinho precisa estar dentro de CarrinhoProvider');
  return v;
}
