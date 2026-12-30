import { useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { CATALOGO } from '../dados/produtos';
import { carrinhoReducer, chaveDoItem, lerCarrinho, QTD_MAXIMA, resumir, type Acao, type Item } from './carrinho';
import { ContextoCarrinho } from './contexto';

const CHAVE = 'quadra:carrinho';

function carregar() {
  try {
    return lerCarrinho(localStorage.getItem(CHAVE), CATALOGO);
  } catch {
    return []; // navegador sem armazenamento (modo privado antigo, bloqueio)
  }
}

// A frase olha o estado atual para dizer o que de fato mudou.
function frase(acao: Acao, itens: Item[]) {
  switch (acao.tipo) {
    case 'adicionar': {
      const atual = itens.find((i) => chaveDoItem(i) === chaveDoItem(acao.item));
      if (atual && atual.qtd >= QTD_MAXIMA) return `Limite de ${QTD_MAXIMA} unidades por item.`;
      const nome = CATALOGO.get(acao.item.produtoId)?.nome ?? 'Peça';
      return `${nome}, tamanho ${acao.item.tamanho}, adicionada à sacola.`;
    }
    case 'alterar':
      return acao.qtd <= 0 ? 'Item removido da sacola.' : `Quantidade alterada para ${Math.min(acao.qtd, QTD_MAXIMA)}.`;
    case 'remover':
      return 'Item removido da sacola.';
    case 'limpar':
      return 'Sacola vazia.';
  }
}

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, despacharBruto] = useReducer(carrinhoReducer, undefined, carregar);
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState({ texto: '', id: 0 });

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(itens));
    } catch {
      /* sem armazenamento: o carrinho só vive nesta aba */
    }
  }, [itens]);

  const valor = useMemo(
    () => ({
      itens,
      resumo: resumir(itens, CATALOGO),
      despachar: (acao: Acao) => {
        despacharBruto(acao);
        setAviso((a) => ({ texto: frase(acao, itens), id: a.id + 1 }));
      },
      aberto,
      abrir: () => setAberto(true),
      fechar: () => setAberto(false),
      aviso,
    }),
    [itens, aberto, aviso],
  );

  return <ContextoCarrinho.Provider value={valor}>{children}</ContextoCarrinho.Provider>;
}
