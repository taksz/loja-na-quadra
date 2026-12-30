import { useEffect, useRef } from 'react';
import { useCarrinho } from '../carrinho/contexto';
import { CATEGORIAS } from '../dados/categorias';
import type { Categoria } from '../dados/tipos';
import { reduzMovimento } from '../ganchos/movimento';
import { Anuncio } from './Anuncio';
import { IconeBusca, IconeSacola } from './Icones';
import { Logo } from './Logo';
import './Header.css';

interface Props {
  busca: string;
  aoBuscar: (texto: string) => void;
  aoEscolherCategoria: (c: Categoria) => void;
}

const irParaCatalogo = () => document.getElementById('catalogo')?.scrollIntoView();

export function Header({ busca, aoBuscar, aoEscolherCategoria }: Props) {
  const { resumo, abrir } = useCarrinho();
  const contador = useRef<HTMLSpanElement>(null);
  const anterior = useRef(resumo.quantidade);

  // O contador dá um pulo quando entra peça nova; diminuir não anima.
  useEffect(() => {
    const subiu = resumo.quantidade > anterior.current;
    anterior.current = resumo.quantidade;
    const el = contador.current;
    if (!subiu || !el || reduzMovimento() || typeof el.animate !== 'function') return;
    el.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  }, [resumo.quantidade]);

  return (
    <header className="topo">
      <div className="topo__barra conteudo">
        <a href="#inicio" className="topo__logo">
          <Logo />
        </a>
        <nav aria-label="Categorias" className="topo__nav">
          <ul>
            {CATEGORIAS.map((c) => (
              <li key={c.id}>
                <a href="#catalogo" onClick={() => aoEscolherCategoria(c.id)}>{c.nome}</a>
              </li>
            ))}
          </ul>
        </nav>
        <form
          role="search"
          className="topo__busca"
          onSubmit={(e) => {
            e.preventDefault();
            irParaCatalogo();
          }}
        >
          <label htmlFor="busca" className="sr-only">Buscar peças</label>
          <IconeBusca className="topo__lupa" />
          <input
            id="busca"
            type="search"
            placeholder="Moletom, Samba, Nike…"
            value={busca}
            onChange={(e) => aoBuscar(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
          />
        </form>
        <button
          type="button"
          className="topo__sacola"
          data-alvo-sacola
          onClick={abrir}
          aria-label={`Abrir sacola, ${resumo.quantidade} ${resumo.quantidade === 1 ? 'peça' : 'peças'}`}
        >
          <IconeSacola />
          <span className="topo__sacola-texto">Sacola</span>
          <span ref={contador} className="topo__contador" data-vazio={resumo.quantidade === 0} aria-hidden="true">
            {resumo.quantidade}
          </span>
        </button>
      </div>
      <Anuncio />
    </header>
  );
}
