import { useRef } from 'react';
import { formatarPreco } from '../dados/preco';
import type { Produto } from '../dados/tipos';
import { Foto } from './Foto';
import './CartaoProduto.css';

const TAMANHOS = '(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw';

// Entrou na loja a partir desta data: ganha o selo "Novo".
export const NOVIDADE_DESDE = '2026-11-25';

interface Props {
  produto: Produto;
  aoAbrir: (id: string, origem?: HTMLElement | null) => void;
}

export function CartaoProduto({ produto, aoAbrir }: Props) {
  const imagem = useRef<HTMLSpanElement>(null);
  const novo = produto.chegada >= NOVIDADE_DESDE;
  const promo = produto.precoAntigo !== undefined;
  const desconto = produto.precoAntigo ? Math.round((1 - produto.preco / produto.precoAntigo) * 100) : 0;
  return (
    <article className="cartao">
      <button type="button" className="cartao__botao" onClick={() => aoAbrir(produto.id, imagem.current)}>
        <span className="cartao__imagem" ref={imagem} data-duas={produto.fotos.length > 1}>
          <Foto foto={produto.fotos[0]} tamanhos={TAMANHOS} className="cartao__foto cartao__foto--frente" decorativa />
          {produto.fotos[1] && (
            <Foto foto={produto.fotos[1]} tamanhos={TAMANHOS} className="cartao__foto cartao__foto--outra" decorativa />
          )}
          <span className="cartao__tamanhos" aria-hidden="true">
            {produto.tamanhos.map((t) => (
              <span key={t} data-esgotado={produto.esgotados.includes(t)}>{t}</span>
            ))}
          </span>
          <span className="cartao__selos">
            {novo && <span className="selo">Novo</span>}
            {promo && (
              <span className="selo selo--promo">
                <span className="sr-only">Promoção, </span>−{desconto}%
              </span>
            )}
          </span>
        </span>
        <span className="cartao__marca" aria-hidden="true" translate="no">{produto.marca}</span>
        <span className="cartao__nome">{produto.nome}</span>
      </button>
      <p className={`preco ${promo ? 'preco--promo' : ''}`}>
        {formatarPreco(produto.preco)}
        {produto.precoAntigo !== undefined && <s><span className="sr-only">de </span>{formatarPreco(produto.precoAntigo)}</s>}
      </p>
      <p className="cartao__cores">
        <span className="sr-only">Cores: {produto.cores.map((c) => c.nome).join(', ')}</span>
        {produto.cores.map((c) => (
          <span key={c.id} className="cartao__cor" style={{ background: c.hex }} aria-hidden="true" />
        ))}
      </p>
    </article>
  );
}
