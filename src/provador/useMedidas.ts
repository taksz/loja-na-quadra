import { useEffect, useState } from 'react';
import { CORPO_INICIAL, lerMedidas, type Corpo } from './tamanho';

const CHAVE = 'quadra:medidas';

function carregar(): Corpo {
  try {
    return lerMedidas(localStorage.getItem(CHAVE));
  } catch {
    return { ...CORPO_INICIAL }; // navegador sem armazenamento
  }
}

/** Medidas do corpo, lembradas entre uma peça e outra. */
export function useMedidas() {
  const [corpo, setCorpo] = useState(carregar);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(corpo));
    } catch {
      // sem armazenamento: as medidas valem só nesta visita
    }
  }, [corpo]);

  return [corpo, setCorpo] as const;
}
