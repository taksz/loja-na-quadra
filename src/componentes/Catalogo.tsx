import { useMemo, useRef } from 'react';
import { filtrarProdutos, ORDENS, type Filtro, type Ordem } from '../catalogo/filtros';
import { CATEGORIAS } from '../dados/categorias';
import { MARCAS, PRODUTOS } from '../dados/produtos';
import { CartaoProduto } from './CartaoProduto';
import { IconeFechar } from './Icones';
import './Catalogo.css';

interface Props {
  filtro: Filtro;
  aoMudar: (f: Filtro) => void;
  aoAbrirProduto: (id: string, origem?: HTMLElement | null) => void;
}

const OPCOES = [{ id: 'todas', nome: 'Tudo' } as const, ...CATEGORIAS];

export function Catalogo({ filtro, aoMudar, aoAbrirProduto }: Props) {
  const lista = useMemo(() => filtrarProdutos(PRODUTOS, filtro), [filtro]);
  const titulo = useRef<HTMLHeadingElement>(null);
  // Os botões de limpar somem depois do clique; o foco vai para o título.
  const mudarEFocar = (f: Filtro) => {
    aoMudar(f);
    titulo.current?.focus();
  };
  const limpar = () => mudarEFocar({ ...filtro, categoria: 'todas', marca: 'todas', busca: '' });

  return (
    <section className="catalogo conteudo" id="catalogo" aria-labelledby="catalogo-titulo">
      <div className="catalogo__topo">
        <h2 id="catalogo-titulo" className="secao-titulo" ref={titulo} tabIndex={-1}>Catálogo</h2>
        <p className="catalogo__total" aria-live="polite">
          {lista.length} {lista.length === 1 ? 'peça' : 'peças'}
        </p>
      </div>

      <div className="catalogo__barra">
        <div className="catalogo__chips" role="group" aria-label="Filtrar por categoria">
          {OPCOES.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              aria-pressed={filtro.categoria === c.id}
              onClick={() => aoMudar({ ...filtro, categoria: c.id })}
            >
              {c.nome}
            </button>
          ))}
        </div>
        <div className="catalogo__selecoes">
        <label className="catalogo__ordem">
          <span>Marca</span>
          <select value={filtro.marca} onChange={(e) => aoMudar({ ...filtro, marca: e.target.value })}>
            <option value="todas">Todas</option>
            {MARCAS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </label>
        <label className="catalogo__ordem">
          <span>Ordenar</span>
          <select value={filtro.ordem} onChange={(e) => aoMudar({ ...filtro, ordem: e.target.value as Ordem })}>
            {ORDENS.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}
          </select>
        </label>
        </div>
      </div>

      {filtro.busca.trim() && (
        <p className="catalogo__busca">
          Resultados para <strong>“{filtro.busca.trim()}”</strong>
          <button type="button" className="catalogo__limpar" onClick={() => mudarEFocar({ ...filtro, busca: '' })}>
            <IconeFechar width={16} height={16} /> Limpar busca
          </button>
        </p>
      )}

      {lista.length > 0 ? (
        <ul className="catalogo__grade">
          {lista.map((p, i) => (
            <li key={p.id} style={{ '--i': Math.min(i, 8) } as React.CSSProperties}>
              <CartaoProduto produto={p} aoAbrir={aoAbrirProduto} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="catalogo__vazio">
          <p className="catalogo__vazio-titulo">Nenhuma peça com esse filtro</p>
          <p>Tente outra palavra, como “cargo” ou “preto”, ou veja tudo.</p>
          <button type="button" className="botao" onClick={limpar}>Ver todas as peças</button>
        </div>
      )}
    </section>
  );
}
