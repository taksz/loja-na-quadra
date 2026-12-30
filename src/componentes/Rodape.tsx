import { CATEGORIAS } from '../dados/categorias';
import { CREDITOS } from '../dados/creditos';
import type { Categoria } from '../dados/tipos';
import { BotaoMovimento } from './BotaoMovimento';
import { Logo } from './Logo';
import './Rodape.css';

export function Rodape({ aoEscolherCategoria }: { aoEscolherCategoria: (c: Categoria) => void }) {
  return (
    <footer className="rodape">
      <div className="conteudo rodape__grade">
        <div className="rodape__marca">
          <Logo className="rodape__logo" />
          <p>Multimarca de streetwear na Asa Norte. Nike, Adidas, Jordan, The North Face e mais, com a nossa linha própria.</p>
        </div>
        <nav aria-label="Loja">
          <h2>Loja</h2>
          <ul>
            {CATEGORIAS.map((c) => (
              <li key={c.id}><a href="#catalogo" onClick={() => aoEscolherCategoria(c.id)}>{c.nome}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Ajuda</h2>
          <ul>
            <li>Trocas em até 30 dias</li>
            <li>Frete grátis a partir de R$&nbsp;299</li>
            <li>Tamanho pelas suas medidas em cada roupa</li>
          </ul>
        </div>
        <div>
          <h2>Quadra</h2>
          <ul>
            <li>SCLN 214, Asa Norte</li>
            <li>Ter a sáb, 10h às 19h</li>
          </ul>
        </div>
      </div>
      <div className="conteudo rodape__aviso">
        <p>
          Projeto demonstrativo de portfólio. A Quadra não existe e nada é vendido. As marcas citadas pertencem aos seus donos.
        </p>
        <details className="rodape__creditos">
          <summary>Fotos do Unsplash</summary>
          <ul>
            {CREDITOS.map((c) => (
              <li key={c.perfil}>
                <a href={`https://unsplash.com/@${c.perfil}`} target="_blank" rel="noopener noreferrer">{c.nome}</a>
              </li>
            ))}
          </ul>
        </details>
        <BotaoMovimento />
        <p>Feito por Arthur Gomes em 2026</p>
      </div>
    </footer>
  );
}
