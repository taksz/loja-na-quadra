import { Fragment, type CSSProperties } from 'react';
import { PRODUTOS } from '../dados/produtos';
import { Foto } from './Foto';
import './Hero.css';

const PALAVRAS = ['Nike,', 'Adidas', 'e', 'The', 'North', 'Face', 'numa'];
const DESTAQUE = ['quadra', 'só'];
const FOTO = PRODUTOS.find((p) => p.id === 'jaqueta-nike-tech')?.fotos[1];

/** Meia quadra de basquete: as linhas se desenham no fundo ao abrir a página. */
function Quadra() {
  return (
    <svg className="hero__quadra" viewBox="0 0 500 470" aria-hidden="true">
      <rect x="2" y="2" width="496" height="466" />
      <rect x="170" y="2" width="160" height="190" />
      <path d="M170 192 A80 80 0 0 0 330 192" />
      <path d="M30 2 V140 A220 220 0 0 0 470 140 V2" />
      <path d="M2 468 H498" />
      <path d="M190 468 A60 60 0 0 1 310 468" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-titulo">
      <Quadra />
      <div className="hero__grade conteudo">
        <div className="hero__texto">
          <p className="hero__chamada">Multimarca de streetwear na Asa Norte, Brasília</p>
          <h1 id="hero-titulo">
            {/* O espaço fica fora da palavra mascarada: dentro de inline-block com overflow ele some. */}
            {PALAVRAS.map((p, i) => (
              <Fragment key={p}>
                <span className="hero__palavra" style={{ '--i': i } as CSSProperties}>
                  <span>{p}</span>
                </span>{' '}
              </Fragment>
            ))}
            <span className="hero__marca-texto">
              {DESTAQUE.map((p, i) => (
                <Fragment key={p}>
                  <span className="hero__palavra" style={{ '--i': PALAVRAS.length + i } as CSSProperties}>
                    <span>{p}</span>
                  </span>
                  {i < DESTAQUE.length - 1 ? ' ' : ''}
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="hero__sub">
            Tênis, moletons e camisetas das marcas que você usa, com o tamanho certo pelas suas medidas. Frete grátis acima
            de R$&nbsp;299.
          </p>
          <div className="hero__acoes">
            <a className="botao" href="#catalogo">Ver catálogo</a>
            <a className="hero__link" href="#lancamentos">Lançamentos</a>
          </div>
        </div>
        <div className="hero__lado">
          {FOTO && (
            <figure className="hero__foto">
              <Foto foto={FOTO} tamanhos="(max-width: 899px) 100vw, 45vw" prioridade />
            </figure>
          )}
          <a className="hero__selo" href="#lancamentos" aria-label="Ver os lançamentos">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="hero-circulo" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <text>
                <textPath href="#hero-circulo">novos drops toda sexta + quadra + </textPath>
              </text>
            </svg>
            <span className="hero__seta" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
