import { useEffect } from 'react';

/**
 * As animações ficam sempre ligadas (escolha do dono do site), salvo quando a pessoa aperta
 * "Pausar animações" no rodapé. Fora do navegador (testes, sem matchMedia) vale como pausado.
 */
export const reduzMovimento = () =>
  typeof window.matchMedia !== 'function' || document.documentElement.dataset.movimento === 'pausado';

/** Fotos com [data-revelar] se abrem de cima para baixo e textos com [data-subir] sobem ao entrar na tela. */
export function useRevelar() {
  useEffect(() => {
    if (reduzMovimento() || typeof IntersectionObserver !== 'function') return;
    const raiz = document.documentElement;
    raiz.classList.add('revelar');
    // Quem é vigiado e quem ganha data-visivel quando ele entra na tela.
    const marcarAo = new Map<Element, HTMLElement[]>();
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          for (const el of marcarAo.get(e.target) ?? []) el.dataset.visivel = '';
          obs.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    );
    const vigiar = (vigia: Element, el: HTMLElement) => {
      const lista = marcarAo.get(vigia);
      if (lista) lista.push(el);
      else {
        marcarAo.set(vigia, [el]);
        obs.observe(vigia);
      }
    };
    // O recorte fechado (clip-path) zera a área visível da própria foto e o observador
    // nunca dispararia, então a foto é vigiada pelo elemento que a envolve.
    document.querySelectorAll<HTMLElement>('[data-revelar]').forEach((el) => vigiar(el.parentElement ?? el, el));
    document.querySelectorAll<HTMLElement>('[data-subir]').forEach((el) => vigiar(el, el));
    return () => {
      obs.disconnect();
      raiz.classList.remove('revelar');
    };
  }, []);
}

/**
 * Uma miniatura da peça voa do botão até a sacola no cabeçalho. Chama aoChegar no fim,
 * ou na hora quando não há animação (movimento reduzido, testes, navegador sem Web Animations).
 */
export function voarParaSacola(origem: DOMRect | undefined, src: string, aoChegar: () => void) {
  const alvo = document.querySelector('[data-alvo-sacola]')?.getBoundingClientRect();
  if (!origem || !alvo || reduzMovimento() || typeof Element.prototype.animate !== 'function') {
    aoChegar();
    return;
  }
  const voo = document.createElement('img');
  voo.src = src;
  voo.alt = '';
  voo.className = 'voo';
  voo.style.left = `${origem.left + origem.width / 2 - 32}px`;
  voo.style.top = `${origem.top + origem.height / 2 - 40}px`;
  document.body.append(voo);

  const dx = alvo.left + alvo.width / 2 - (origem.left + origem.width / 2);
  const dy = alvo.top + alvo.height / 2 - (origem.top + origem.height / 2);
  const animacao = voo.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 96}px) scale(0.75)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0.4 },
    ],
    { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  );
  // Termina uma vez só: no fim da animação ou pelo relógio, se a aba parar de desenhar quadros.
  let terminou = false;
  const fim = () => {
    if (terminou) return;
    terminou = true;
    clearTimeout(relogio);
    animacao.cancel();
    voo.remove();
    aoChegar();
  };
  const relogio = setTimeout(fim, 900);
  animacao.onfinish = fim;
  animacao.oncancel = fim;
}
