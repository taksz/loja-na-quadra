import { useState } from 'react';

const CHAVE = 'quadra:movimento';

/** Pausa ou volta todas as animações do site. A escolha fica salva e vale ao reabrir. */
export function BotaoMovimento() {
  const [pausado, setPausado] = useState(() => document.documentElement.dataset.movimento === 'pausado');

  const alternar = () => {
    const novo = !pausado;
    setPausado(novo);
    if (novo) document.documentElement.dataset.movimento = 'pausado';
    else delete document.documentElement.dataset.movimento;
    try {
      if (novo) localStorage.setItem(CHAVE, 'pausado');
      else localStorage.removeItem(CHAVE);
    } catch {
      // sem armazenamento: vale só nesta visita
    }
  };

  return (
    <button type="button" className="rodape__movimento" aria-pressed={pausado} onClick={alternar}>
      {pausado ? 'Ligar animações' : 'Pausar animações'}
    </button>
  );
}
