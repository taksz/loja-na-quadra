import type { Categoria } from './tipos';

export interface InfoCategoria {
  id: Categoria;
  nome: string;
  chamada: string;
}

export const CATEGORIAS: InfoCategoria[] = [
  { id: 'camisetas', nome: 'Camisetas', chamada: 'Nike, Adidas, Tommy e New Balance' },
  { id: 'moletons', nome: 'Moletons e jaquetas', chamada: 'Tech Fleece, Firebird e Nuptse' },
  { id: 'calcas', nome: 'Calças', chamada: 'Moletom e cargo' },
  { id: 'tenis', nome: 'Tênis', chamada: 'Air Force 1, Samba e Jordan' },
  { id: 'acessorios', nome: 'Acessórios', chamada: 'Bonés e óculos Oakley' },
];

export const nomeDaCategoria = (id: Categoria) => CATEGORIAS.find((c) => c.id === id)?.nome ?? id;
