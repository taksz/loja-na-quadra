import { CATEGORIAS } from '../dados/categorias';
import { PRODUTOS } from '../dados/produtos';
import type { Categoria } from '../dados/tipos';
import { Foto } from './Foto';
import './Categorias.css';

// Foto de capa de cada categoria: produto, índice da foto e largura em que aparece.
const CAPA: Record<Categoria, [string, number, string]> = {
  camisetas: ['camiseta-adidas-trefoil', 0, '(max-width: 767px) 100vw, 50vw'],
  moletons: ['jaqueta-tnf-nuptse', 0, '(max-width: 767px) 100vw, 50vw'],
  calcas: ['calca-cargo-camuflada', 0, '(max-width: 767px) 50vw, 33vw'],
  tenis: ['tenis-jordan-4', 0, '(max-width: 767px) 50vw, 33vw'],
  acessorios: ['oculos-oakley-sutro', 0, '(max-width: 767px) 100vw, 33vw'],
};

export function Categorias({ aoEscolher }: { aoEscolher: (c: Categoria) => void }) {
  return (
    <section className="categorias conteudo" aria-labelledby="cat-titulo">
      <h2 id="cat-titulo" className="secao-titulo" data-subir>Categorias</h2>
      <ul className="categorias__grade">
        {CATEGORIAS.map((c) => {
          const [idCapa, indice, tamanhos] = CAPA[c.id];
          const capa = PRODUTOS.find((p) => p.id === idCapa)?.fotos[indice];
          const total = PRODUTOS.filter((p) => p.categoria === c.id).length;
          return (
            <li key={c.id} className={`categorias__item categorias__item--${c.id}`}>
              <a
                href="#catalogo"
                className="categorias__link"
                data-revelar
                onClick={() => aoEscolher(c.id)}
              >
                {capa && <Foto foto={capa} tamanhos={tamanhos} className="categorias__foto" decorativa />}
                <span className="categorias__texto">
                  <span className="categorias__nome">{c.nome}</span>
                  <span className="categorias__chamada">{c.chamada}</span>
                  <span className="categorias__total">{total} peças</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
