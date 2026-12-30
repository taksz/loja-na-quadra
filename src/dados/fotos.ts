import type { Foto, Produto } from './tipos';

/** Fotos para a cor escolhida: as dessa cor primeiro, depois as que valem para todas. */
export function fotosDaCor(produto: Produto, corId: string): Foto[] {
  const daCor = produto.fotos.filter((f) => f.cor === corId);
  const gerais = produto.fotos.filter((f) => !f.cor);
  const lista = [...daCor, ...gerais];
  return lista.length > 0 ? lista : [...produto.fotos];
}

const BASE = `${import.meta.env.BASE_URL}fotos/`;

/** Endereços da foto: 960 px e a versão leve de 480 px. */
export const enderecosDaFoto = (f: Foto) => ({
  src: `${BASE}${f.arquivo}.webp`,
  srcSet: `${BASE}${f.arquivo}-p.webp 480w, ${BASE}${f.arquivo}.webp 960w`,
});
