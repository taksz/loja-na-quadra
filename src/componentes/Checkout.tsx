import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import type { Resumo } from '../carrinho/carrinho';
import { useCarrinho } from '../carrinho/contexto';
import { validarCheckout, type DadosCheckout, type Erros } from '../checkout/validar';
import { formatarPreco } from '../dados/preco';
import { useDialogo } from '../ganchos/useDialogo';
import { IconeCheck, IconeFechar } from './Icones';
import './Checkout.css';

const CAMPOS: { id: keyof DadosCheckout; rotulo: string; tipo: string; auto: string; ajuda?: string }[] = [
  { id: 'nome', rotulo: 'Nome', tipo: 'text', auto: 'name' },
  { id: 'email', rotulo: 'E-mail', tipo: 'email', auto: 'email', ajuda: 'Nenhuma mensagem é enviada de verdade' },
  { id: 'cep', rotulo: 'CEP', tipo: 'text', auto: 'postal-code' },
  { id: 'numero', rotulo: 'Número', tipo: 'text', auto: 'address-line2' },
];

const VAZIO: DadosCheckout = { nome: '', email: '', cep: '', numero: '' };

const gerarPedido = () => `VRL-${Math.floor(10000 + Math.random() * 89999)}`;

export function Checkout({ aoFechar }: { aoFechar: () => void }) {
  const { ref, fechar, aoClicarFundo, aoApertarFundo } = useDialogo(aoFechar);
  const { resumo, despachar } = useCarrinho();
  const id = useId();
  const [dados, setDados] = useState(VAZIO);
  const [erros, setErros] = useState<Erros>({});
  const [pedido, setPedido] = useState<{ numero: string; resumo: Resumo } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const tituloSucesso = useRef<HTMLHeadingElement>(null);

  // O formulário some no sucesso: o foco vai para o título da confirmação.
  useEffect(() => {
    if (pedido) tituloSucesso.current?.focus();
  }, [pedido]);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const achados = validarCheckout(dados);
    // Aplica os erros antes de focar, para o campo já chegar com aria-invalid e a mensagem.
    flushSync(() => setErros(achados));
    const primeiro = CAMPOS.find((c) => achados[c.id]);
    if (primeiro) {
      form.current?.querySelector<HTMLInputElement>(`[name="${primeiro.id}"]`)?.focus();
      return;
    }
    setPedido({ numero: gerarPedido(), resumo });
    despachar({ tipo: 'limpar' });
  };

  return (
    <dialog ref={ref} className="checkout" aria-labelledby={`${id}-titulo`} onClick={aoClicarFundo} onPointerDown={aoApertarFundo}>
      <div className="checkout__caixa">
        <button type="button" className="icone-botao checkout__fechar" onClick={fechar} aria-label="Fechar">
          <IconeFechar />
        </button>

        {pedido ? (
          <div className="checkout__sucesso">
            <span className="checkout__selo" aria-hidden="true"><IconeCheck width={28} height={28} /></span>
            <h2 id={`${id}-titulo`} ref={tituloSucesso} tabIndex={-1}>Pedido simulado</h2>
            <p>
              O pedido <strong>{pedido.numero}</strong> de {formatarPreco(pedido.resumo.total)} foi registrado só nesta tela.
              Nada foi cobrado e nenhuma peça vai sair da loja.
            </p>
            <button type="button" className="botao" onClick={fechar}>Voltar à loja</button>
          </div>
        ) : (
          <>
            <h2 id={`${id}-titulo`}>Finalizar compra</h2>
            <p className="checkout__aviso">Simulação: não há pagamento e nenhum dado sai do seu navegador.</p>

            <dl className="checkout__resumo">
              <div><dt>{resumo.quantidade} {resumo.quantidade === 1 ? 'peça' : 'peças'}</dt><dd className="preco">{formatarPreco(resumo.subtotal)}</dd></div>
              <div><dt>Frete</dt><dd className="preco">{resumo.frete === 0 ? 'Grátis' : formatarPreco(resumo.frete)}</dd></div>
              <div className="checkout__total"><dt>Total</dt><dd className="preco">{formatarPreco(resumo.total)}</dd></div>
            </dl>

            <form ref={form} className="checkout__form" onSubmit={enviar} noValidate>
              {CAMPOS.map((c) => {
                const erro = erros[c.id];
                const descricao = [c.ajuda && `${id}-${c.id}-ajuda`, erro && `${id}-${c.id}-erro`].filter(Boolean).join(' ');
                return (
                  <div key={c.id} className={`campo campo--${c.id}`}>
                    <label htmlFor={`${id}-${c.id}`}>{c.rotulo}</label>
                    <input
                      id={`${id}-${c.id}`}
                      name={c.id}
                      type={c.tipo}
                      autoComplete={c.auto}
                      inputMode={c.id === 'cep' ? 'numeric' : undefined}
                      maxLength={c.id === 'cep' ? 9 : 80}
                      value={dados[c.id]}
                      aria-invalid={erro ? true : undefined}
                      aria-describedby={descricao || undefined}
                      onChange={(e) => setDados({ ...dados, [c.id]: e.target.value })}
                    />
                    {c.ajuda && <p id={`${id}-${c.id}-ajuda`} className="campo__ajuda">{c.ajuda}</p>}
                    {erro && <p id={`${id}-${c.id}-erro`} className="erro">{erro}</p>}
                  </div>
                );
              })}
              <button type="submit" className="botao checkout__enviar" disabled={resumo.quantidade === 0}>
                Confirmar pedido simulado
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
