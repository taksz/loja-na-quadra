import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useCarrinho } from '../carrinho/contexto';
import { nomeDaCategoria } from '../dados/categorias';
import { enderecosDaFoto, fotosDaCor } from '../dados/fotos';
import { TABELAS } from '../dados/medidas';
import { formatarPreco } from '../dados/preco';
import type { Produto } from '../dados/tipos';
import { voarParaSacola } from '../ganchos/movimento';
import { useDialogo } from '../ganchos/useDialogo';
import { PainelMedidas } from '../provador/PainelMedidas';
import { recomendarTamanho } from '../provador/tamanho';
import { useMedidas } from '../provador/useMedidas';
import { IconeFechar } from './Icones';
import { Foto } from './Foto';
import './ModalProduto.css';

export function ModalProduto({ produto, aoFechar }: { produto: Produto; aoFechar: () => void }) {
  const { ref, fechar, aoClicarFundo, aoApertarFundo } = useDialogo(aoFechar);
  const { despachar, abrir } = useCarrinho();
  const id = useId();
  const unico = produto.tamanhos.length === 1 && !produto.esgotados.includes(produto.tamanhos[0]);
  const [corId, setCorId] = useState(produto.cores[0].id);
  const [tamanho, setTamanho] = useState(unico ? produto.tamanhos[0] : '');
  const [indiceFoto, setIndiceFoto] = useState(0);
  const [erro, setErro] = useState('');
  const primeiroTamanho = useRef<HTMLInputElement>(null);
  const primeiraMedida = useRef<HTMLInputElement>(null);
  const botaoAdicionar = useRef<HTMLButtonElement>(null);
  const [medidasAbertas, setMedidasAbertas] = useState(false);
  const [corpo, setCorpo] = useMedidas();
  const cor = produto.cores.find((c) => c.id === corId) ?? produto.cores[0];
  const promo = produto.precoAntigo !== undefined;
  const fotos = fotosDaCor(produto, cor.id);
  const fotoAtual = fotos[Math.min(indiceFoto, fotos.length - 1)];
  const rec = TABELAS[produto.tipo] ? recomendarTamanho(produto, corpo) : null;

  // Abre o painel de medidas e leva o foco ao primeiro controle; fecha se já estiver aberto.
  const alternarMedidas = () => {
    if (medidasAbertas) {
      setMedidasAbertas(false);
      return;
    }
    flushSync(() => setMedidasAbertas(true));
    primeiraMedida.current?.focus();
  };

  const adicionar = () => {
    if (!tamanho) {
      setErro('Escolha um tamanho');
      primeiroTamanho.current?.focus();
      return;
    }
    const origem = botaoAdicionar.current?.getBoundingClientRect();
    despachar({ tipo: 'adicionar', item: { produtoId: produto.id, cor: cor.id, tamanho, qtd: 1 } });
    fechar();
    // A peça voa até a sacola do cabeçalho; a gaveta abre quando ela chega.
    voarParaSacola(origem, enderecosDaFoto(fotos[0] ?? fotoAtual).src, abrir);
  };

  return (
    <dialog ref={ref} className="modal" aria-labelledby={`${id}-nome`} onClick={aoClicarFundo} onPointerDown={aoApertarFundo}>
      <div className="modal__caixa">
        <button type="button" className="icone-botao modal__fechar" onClick={fechar} aria-label="Fechar">
          <IconeFechar />
        </button>

        <div className="modal__galeria">
          <div className="modal__foto" style={{ viewTransitionName: 'foto-peca' }}>
            <Foto key={fotoAtual.arquivo} foto={fotoAtual} tamanhos="(max-width: 767px) 100vw, 560px" prioridade />
          </div>
          {fotos.length > 1 && (
            <div className="modal__miniaturas" role="group" aria-label="Fotos da peça">
              {fotos.map((f, i) => (
                <button
                  key={f.arquivo}
                  type="button"
                  className="modal__miniatura"
                  aria-pressed={f === fotoAtual}
                  aria-label={`Foto ${i + 1} de ${fotos.length}`}
                  onClick={() => setIndiceFoto(i)}
                >
                  <Foto foto={f} tamanhos="72px" decorativa />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__info">
          <p className="modal__categoria"><span translate="no">{produto.marca}</span>, {nomeDaCategoria(produto.categoria).toLowerCase()}</p>
          <h2 id={`${id}-nome`} className="modal__nome">{produto.nome}</h2>
          <p className={`preco modal__preco ${promo ? 'preco--promo' : ''}`}>
            {formatarPreco(produto.preco)}
            {produto.precoAntigo !== undefined && <s><span className="sr-only">de </span>{formatarPreco(produto.precoAntigo)}</s>}
          </p>
          <p className="modal__descricao">{produto.descricao}</p>

          <fieldset className="modal__grupo">
            <legend>Cor: <strong>{cor.nome}</strong></legend>
            <div className="modal__cores">
              {produto.cores.map((c) => (
                <label key={c.id} className="modal__cor" style={{ '--cor': c.hex } as React.CSSProperties}>
                  <input type="radio" name={`${id}-cor`} value={c.id} checked={c.id === corId} onChange={() => {
                    setCorId(c.id);
                    setIndiceFoto(0);
                  }} />
                  <span className="sr-only">{c.nome}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="modal__grupo" aria-describedby={erro ? `${id}-erro` : undefined}>
            <legend>Tamanho</legend>
            <div className="modal__tamanhos">
              {produto.tamanhos.map((t, i) => {
                const esgotado = produto.esgotados.includes(t);
                return (
                  <label key={t} className="modal__tamanho" data-esgotado={esgotado}>
                    <input
                      ref={i === produto.tamanhos.findIndex((x) => !produto.esgotados.includes(x)) ? primeiroTamanho : undefined}
                      type="radio"
                      name={`${id}-tamanho`}
                      value={t}
                      disabled={esgotado}
                      aria-label={esgotado ? `${t}, esgotado` : t}
                      checked={tamanho === t}
                      onChange={() => {
                        setTamanho(t);
                        setErro('');
                      }}
                    />
                    <span aria-hidden="true">{t}</span>
                  </label>
                );
              })}
            </div>
            {erro && <p id={`${id}-erro`} className="erro" role="alert">{erro}</p>}
            {rec && (
              <button type="button" className="modal__provar" aria-expanded={medidasAbertas} onClick={alternarMedidas}>
                {medidasAbertas ? 'Fechar as medidas' : 'Descobrir meu tamanho'}
              </button>
            )}
          </fieldset>

          {rec && medidasAbertas && (
            <PainelMedidas
              produto={produto}
              corpo={corpo}
              aoMudar={setCorpo}
              recomendacao={rec}
              selecionado={tamanho}
              aoUsar={(t) => {
                setTamanho(t);
                setErro('');
              }}
              refPrimeiro={primeiraMedida}
            />
          )}

          <button ref={botaoAdicionar} type="button" className="botao modal__adicionar" onClick={adicionar}>
            Adicionar à sacola
          </button>

          <ul className="modal__detalhes">
            {produto.detalhes.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
