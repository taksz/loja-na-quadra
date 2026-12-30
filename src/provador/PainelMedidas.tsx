import { useEffect, useId, useRef, useState, type Ref } from 'react';
import { TABELAS } from '../dados/medidas';
import type { Produto } from '../dados/tipos';
import { LIMITES, descreverRecomendacao, escolhaRecomendada, type Corpo, type Recomendacao } from './tamanho';
import './PainelMedidas.css';

const CAMPOS: readonly { chave: keyof Corpo; rotulo: string }[] = [
  { chave: 'altura', rotulo: 'Altura' },
  { chave: 'peito', rotulo: 'Peito' },
  { chave: 'cintura', rotulo: 'Cintura' },
  { chave: 'quadril', rotulo: 'Quadril' },
];

function papel(produto: Produto, chave: keyof Corpo) {
  if (chave === 'altura') return 'Muda o comprimento';
  const tabela = TABELAS[produto.tipo];
  if (tabela?.principal === chave) return 'Define o tamanho';
  if (tabela?.secundaria === chave) return 'Ajuda a decidir';
  return 'Não pesa nesta peça';
}

interface Props {
  produto: Produto;
  corpo: Corpo;
  aoMudar: (corpo: Corpo) => void;
  recomendacao: Recomendacao;
  selecionado: string;
  aoUsar: (tamanho: string) => void;
  refPrimeiro?: Ref<HTMLInputElement>;
}

export function PainelMedidas({ produto, corpo, aoMudar, recomendacao, selecionado, aoUsar, refPrimeiro }: Props) {
  const id = useId();
  const escolha = escolhaRecomendada(recomendacao);
  const jaEscolhido = escolha !== null && escolha === selecionado;
  const bloqueado = escolha === null || jaEscolhido;
  const [aviso, setAviso] = useState('');
  const anterior = useRef(escolha);

  // Anuncia só quando o tamanho recomendado muda, e depois de o controle parar.
  useEffect(() => {
    if (anterior.current === escolha) return;
    anterior.current = escolha;
    const t = setTimeout(() => {
      setAviso(escolha ? `Tamanho recomendado agora: ${escolha}` : 'Nenhum tamanho disponível para essas medidas');
    }, 450);
    return () => clearTimeout(t);
  }, [escolha]);

  const usar = () => {
    if (bloqueado) return;
    aoUsar(escolha);
    setAviso(`Tamanho ${escolha} selecionado`);
  };

  return (
    <section className="medidas" aria-labelledby={`${id}-titulo`}>
      <div className="medidas__topo">
        <h3 id={`${id}-titulo`} className="medidas__titulo">Suas medidas</h3>
        <p className="medidas__nota">Em centímetros. Ficam salvas neste navegador.</p>
      </div>

      <div className="medidas__controles">
        {CAMPOS.map(({ chave, rotulo }, i) => {
          const campo = `${id}-${chave}`;
          const { min, max, passo } = LIMITES[chave];
          return (
            <div key={chave} className="medidas__controle">
              <label htmlFor={campo}>{rotulo}</label>
              <output htmlFor={campo}>{corpo[chave]} cm</output>
              <input
                ref={i === 0 ? refPrimeiro : undefined}
                id={campo}
                type="range"
                min={min}
                max={max}
                step={passo}
                value={corpo[chave]}
                aria-describedby={`${campo}-papel`}
                aria-valuetext={`${corpo[chave]} centímetros`}
                onChange={(e) => aoMudar({ ...corpo, [chave]: Number(e.target.value) })}
              />
              <p id={`${campo}-papel`} className="medidas__papel">{papel(produto, chave)}</p>
            </div>
          );
        })}
      </div>

      <div className="medidas__resultado">
        <p className="medidas__rotulo">Tamanho recomendado</p>
        <p className="medidas__tamanho">{escolha ?? recomendacao.ideal.tamanho}</p>
        <p className="medidas__frase">{descreverRecomendacao(recomendacao)}</p>
        <button type="button" className="botao medidas__usar" aria-disabled={bloqueado} onClick={usar}>
          Usar este tamanho
        </button>
        {jaEscolhido && <p className="medidas__nota">O {escolha} já está selecionado</p>}
        <p className="sr-only" role="status" aria-live="polite">{aviso}</p>
      </div>

      <details className="medidas__ajuda">
        <summary>Como medir</summary>
        <ul>
          <li>Altura: descalço, de costas para a parede</li>
          <li>Peito: fita na parte mais larga, por baixo dos braços</li>
          <li>Cintura: na altura do umbigo, sem apertar</li>
          <li>Quadril: na parte mais larga, com os pés juntos</li>
        </ul>
      </details>
    </section>
  );
}
