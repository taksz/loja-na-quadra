import { useEffect, useState } from 'react';
import { useCarrinho } from '../carrinho/contexto';

/**
 * Região viva com o último aviso da sacola. Fica dentro de cada dialog, porque
 * com showModal() tudo fora dele fica inerte e não é anunciado.
 */
export function Anuncio() {
  const { aviso } = useCarrinho();
  const [texto, setTexto] = useState('');

  useEffect(() => {
    // Preenche depois de montar: região que já nasce com texto costuma não ser lida.
    const t = setTimeout(() => setTexto(aviso.texto), 120);
    return () => clearTimeout(t);
  }, [aviso]);

  return <p className="sr-only" role="status" aria-live="polite">{texto}</p>;
}
