import { useRef, type CSSProperties } from 'react';
import { PRODUTOS } from '../dados/produtos';
import { reduzMovimento } from '../ganchos/movimento';
import { CartaoProduto } from './CartaoProduto';
import { IconeSeta } from './Icones';
import './Lancamentos.css';

// As oito peças que chegaram por último.
const NOVOS = [...PRODUTOS].sort((a, b) => b.chegada.localeCompare(a.chegada)).slice(0, 8);

interface Props {
  aoAbrirProduto: (id: string, origem?: HTMLElement | null) => void;
}

/** Trilho com os lançamentos: rola para o lado com o dedo, o mouse ou as setas. */
export function Lancamentos({ aoAbrirProduto }: Props) {
  const trilho = useRef<HTMLUListElement>(null);
  const rolar = (sentido: 1 | -1) => {
    const t = trilho.current;
    t?.scrollBy({ left: sentido * t.clientWidth * 0.8, behavior: reduzMovimento() ? 'auto' : 'smooth' });
  };

  return (
    <section className="lancamentos" id="lancamentos" aria-labelledby="lanc-titulo">
      <div className="conteudo lancamentos__topo">
        <h2 id="lanc-titulo" className="secao-titulo" data-subir>Lançamentos</h2>
        <div className="lancamentos__setas">
          <button type="button" className="icone-botao lancamentos__seta" aria-label="Ver anteriores" onClick={() => rolar(-1)}>
            <IconeSeta className="lancamentos__seta-voltar" />
          </button>
          <button type="button" className="icone-botao lancamentos__seta" aria-label="Ver próximos" onClick={() => rolar(1)}>
            <IconeSeta />
          </button>
        </div>
      </div>
      <ul className="lancamentos__trilho" ref={trilho} aria-label="Peças que chegaram por último">
        {NOVOS.map((p, i) => (
          <li key={p.id} data-subir style={{ '--i': i } as CSSProperties}>
            <CartaoProduto produto={p} aoAbrir={aoAbrirProduto} />
          </li>
        ))}
      </ul>
    </section>
  );
}
