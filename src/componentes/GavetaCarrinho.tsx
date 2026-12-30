import { useRef } from 'react';
import { chaveDoItem, FRETE_GRATIS_A_PARTIR, QTD_MAXIMA } from '../carrinho/carrinho';
import { useCarrinho } from '../carrinho/contexto';
import { formatarPreco } from '../dados/preco';
import { CATALOGO } from '../dados/produtos';
import { useDialogo } from '../ganchos/useDialogo';
import { Anuncio } from './Anuncio';
import { IconeFechar, IconeLixo, IconeMais, IconeMenos } from './Icones';
import { fotosDaCor } from '../dados/fotos';
import { Foto } from './Foto';
import './GavetaCarrinho.css';

export function GavetaCarrinho({ aoFinalizar }: { aoFinalizar: () => void }) {
  const { itens, resumo, despachar, fechar: fecharEstado } = useCarrinho();
  const { ref, fechar, aoClicarFundo, aoApertarFundo } = useDialogo(fecharEstado);
  const falta = FRETE_GRATIS_A_PARTIR - resumo.subtotal;
  const progresso = Math.min(100, Math.round((resumo.subtotal / FRETE_GRATIS_A_PARTIR) * 100));
  const titulo = useRef<HTMLHeadingElement>(null);

  // O botão que some ao remover levaria o foco junto: ele vai para o título.
  const remover = (chave: string) => {
    despachar({ tipo: 'remover', chave });
    titulo.current?.focus();
  };

  return (
    <dialog ref={ref} className="gaveta" aria-labelledby="gaveta-titulo" onClick={aoClicarFundo} onPointerDown={aoApertarFundo}>
      <div className="gaveta__caixa">
        <Anuncio />
        <div className="gaveta__topo">
          <h2 id="gaveta-titulo" ref={titulo} tabIndex={-1}>Sacola <span>({resumo.quantidade})</span></h2>
          <button type="button" className="icone-botao" onClick={fechar} aria-label="Fechar sacola">
            <IconeFechar />
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="gaveta__vazia">
            <p className="gaveta__vazia-titulo">Sua sacola está vazia</p>
            <p>Escolha uma peça no catálogo e ela aparece aqui.</p>
            <a href="#catalogo" className="botao" onClick={fechar}>Ver catálogo</a>
          </div>
        ) : (
          <>
            <div className="gaveta__frete">
              <p>{falta > 0 ? <>Faltam <strong>{formatarPreco(falta)}</strong> para o frete grátis</> : 'Seu frete é grátis'}</p>
              <div className="gaveta__barra" aria-hidden="true"><span style={{ width: `${progresso}%` }} /></div>
            </div>

            <ul className="gaveta__itens">
              {itens.map((item) => {
                const p = CATALOGO.get(item.produtoId);
                if (!p) return null;
                const cor = p.cores.find((c) => c.id === item.cor) ?? p.cores[0];
                const chave = chaveDoItem(item);
                const rotulo = `${p.nome}, ${cor.nome}, ${item.tamanho}`;
                return (
                  <li key={chave} className="gaveta__item">
                    <div className="gaveta__miniatura"><Foto foto={fotosDaCor(p, cor.id)[0]} tamanhos="76px" decorativa /></div>
                    <div className="gaveta__dados">
                      <p className="gaveta__nome">{p.nome}</p>
                      <p className="gaveta__variante">{cor.nome}, tamanho {item.tamanho}</p>
                      <div className="gaveta__qtd" role="group" aria-label={`Quantidade de ${rotulo}`}>
                        <button type="button" onClick={() => (item.qtd <= 1 ? remover(chave) : despachar({ tipo: 'alterar', chave, qtd: item.qtd - 1 }))} aria-label="Diminuir">
                          <IconeMenos width={16} height={16} />
                        </button>
                        <span aria-live="polite">{item.qtd}</span>
                        <button
                          type="button"
                          aria-label="Aumentar"
                          aria-disabled={item.qtd >= QTD_MAXIMA}
                          onClick={() => item.qtd < QTD_MAXIMA && despachar({ tipo: 'alterar', chave, qtd: item.qtd + 1 })}
                        >
                          <IconeMais width={16} height={16} />
                        </button>
                      </div>
                    </div>
                    <div className="gaveta__lado">
                      <p className="preco">{formatarPreco(p.preco * item.qtd)}</p>
                      <button type="button" className="icone-botao" onClick={() => remover(chave)} aria-label={`Remover ${rotulo}`}>
                        <IconeLixo width={18} height={18} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="gaveta__rodape">
              <dl className="gaveta__contas">
                <div><dt>Subtotal</dt><dd className="preco">{formatarPreco(resumo.subtotal)}</dd></div>
                <div><dt>Frete</dt><dd className="preco">{resumo.frete === 0 ? 'Grátis' : formatarPreco(resumo.frete)}</dd></div>
                <div className="gaveta__total"><dt>Total</dt><dd className="preco">{formatarPreco(resumo.total)}</dd></div>
              </dl>
              <button
                type="button"
                className="botao gaveta__finalizar"
                onClick={() => {
                  fechar();
                  aoFinalizar();
                }}
              >
                Finalizar compra
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
