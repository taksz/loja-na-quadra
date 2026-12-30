import { useEffect, useEffectEvent, useRef } from 'react';

/**
 * Abre um <dialog> nativo como modal ao montar e avisa quando ele fecha
 * (Esc, botão ou clique fora). O dialog nativo já prende o foco e
 * devolve o foco para quem abriu.
 */
export function useDialogo(aoFechar: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const fechou = useEffectEvent(aoFechar);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    }
    // O evento 'close' chega depois, numa tarefa à parte. Se o dialog já
    // reabriu (montagem dupla do StrictMode), o aviso antigo é ignorado.
    const aoClose = () => {
      if (!d.open) fechou();
    };
    d.addEventListener('close', aoClose);
    return () => d.removeEventListener('close', aoClose);
  }, []);

  const fechar = () => {
    const d = ref.current;
    if (d && typeof d.close === 'function' && d.open) d.close();
    else aoFechar();
  };

  // Clique no fundo escuro fecha, mas só se começou no fundo: arrastar a seleção
  // de um campo até fora do conteúdo não pode fechar o checkout.
  const comecouNoFundo = useRef(false);
  const aoApertarFundo = (e: React.PointerEvent<HTMLDialogElement>) => {
    comecouNoFundo.current = e.target === e.currentTarget;
  };
  const aoClicarFundo = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (comecouNoFundo.current && e.target === e.currentTarget) fechar();
    comecouNoFundo.current = false;
  };

  return { ref, fechar, aoClicarFundo, aoApertarFundo };
}
