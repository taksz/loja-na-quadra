import { useRef } from 'react';
import { formatarPreco } from '../dados/preco';
import { PRODUTOS } from '../dados/produtos';
import type { Produto } from '../dados/tipos';
import { Foto } from './Foto';
import './Destaques.css';

const buscar = (id: string): Produto => {
  const p = PRODUTOS.find((x) => x.id === id);
  if (!p) throw new Error(`Produto ${id} não existe`);
  return p;
};

// A peça da vez em tamanho grande e outras três que mais saíram.
const DA_VEZ = buscar('jaqueta-nike-tech');
const OUTROS = ['tenis-samba', 'jaqueta-tnf-nuptse', 'oculos-oakley-sutro'].map(buscar);
const FOTO_DA_VEZ = DA_VEZ.fotos[0];

export function Destaques({ aoAbrirProduto }: { aoAbrirProduto: (id: string, origem?: HTMLElement | null) => void }) {
  const quadro = useRef<HTMLSpanElement>(null);
  return (
    <section className="vitrine acento-bloco" id="destaques" aria-labelledby="dest-titulo">
      <div className="conteudo vitrine__grade">
        <div className="vitrine__foto">
          <span className="vitrine__quadro" ref={quadro} data-revelar>
            <Foto foto={FOTO_DA_VEZ} tamanhos="(max-width: 899px) 100vw, 58vw" />
          </span>
        </div>

        <div className="vitrine__texto">
          <h2 id="dest-titulo" className="secao-titulo" data-subir>Mais pedidos</h2>
          <p className="vitrine__sub">O que mais saiu da loja neste semestre</p>

          <article className="vitrine__vez">
            <h3>{DA_VEZ.nome}</h3>
            <p className="preco">{formatarPreco(DA_VEZ.preco)}</p>
            <p className="vitrine__descricao">{DA_VEZ.descricao}</p>
            <button type="button" className="botao botao--acento" onClick={() => aoAbrirProduto(DA_VEZ.id, quadro.current)}>
              Escolher tamanho
            </button>
          </article>

          <ul className="vitrine__lista">
            {OUTROS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className="vitrine__item"
                  onClick={(e) => aoAbrirProduto(p.id, e.currentTarget.querySelector<HTMLElement>('.vitrine__mini'))}
                >
                  <span className="vitrine__mini"><Foto foto={p.fotos[0]} tamanhos="56px" decorativa /></span>
                  <span className="vitrine__nome">{p.nome}</span>
                  <span className="preco">{formatarPreco(p.preco)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
