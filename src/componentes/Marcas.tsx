import { MARCAS, PRODUTOS } from '../dados/produtos';
import './Marcas.css';

function Estrela() {
  return (
    <svg className="marcas__estrela" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

/**
 * Letreiro verde com o nome de cada marca correndo; clicar filtra o catálogo.
 * A segunda cópia só fecha o laço e fica fora do leitor de tela e do Tab.
 */
export function Marcas({ aoEscolher }: { aoEscolher: (marca: string) => void }) {
  const lista = (copia: boolean) => (
    <ul className="marcas__lista" aria-hidden={copia || undefined} translate="no">
      {MARCAS.map((m) => {
        const total = PRODUTOS.filter((p) => p.marca === m).length;
        return (
          <li key={m}>
            <a
              href="#catalogo"
              tabIndex={copia ? -1 : undefined}
              onClick={() => aoEscolher(m)}
              aria-label={`${m}, ${total} ${total === 1 ? 'peça' : 'peças'}`}
            >
              {m}
              <span className="marcas__total" aria-hidden="true">{total}</span>
            </a>
            <Estrela />
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className="marcas acento-bloco" aria-labelledby="marcas-titulo">
      <h2 id="marcas-titulo" className="sr-only">Marcas</h2>
      <div className="marcas__trilho">
        {lista(false)}
        {lista(true)}
      </div>
    </section>
  );
}
