import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useCarrinho } from './carrinho/contexto';
import type { Filtro } from './catalogo/filtros';
import { Catalogo } from './componentes/Catalogo';
import { Categorias } from './componentes/Categorias';
import { Checkout } from './componentes/Checkout';
import { Destaques } from './componentes/Destaques';
import { Faixa } from './componentes/Faixa';
import { GavetaCarrinho } from './componentes/GavetaCarrinho';
import { Header } from './componentes/Header';
import { Hero } from './componentes/Hero';
import { Lancamentos } from './componentes/Lancamentos';
import { Marcas } from './componentes/Marcas';
import { ModalProduto } from './componentes/ModalProduto';
import { Rodape } from './componentes/Rodape';
import { CATALOGO } from './dados/produtos';
import type { Categoria } from './dados/tipos';
import { reduzMovimento, useRevelar } from './ganchos/movimento';

const INICIAL: Filtro = { categoria: 'todas', marca: 'todas', busca: '', ordem: 'relevancia' };

export function App() {
  const [filtro, setFiltro] = useState(INICIAL);
  const [produtoId, setProdutoId] = useState<string | null>(null);
  const [checkout, setCheckout] = useState(false);
  const { aberto: sacolaAberta } = useCarrinho();
  const produto = produtoId ? CATALOGO.get(produtoId) : undefined;

  useRevelar();

  // Atalhos de fora do catálogo (cabeçalho, rodapé, categorias, marcas) começam do zero; os chips do catálogo combinam.
  const escolherCategoria = (categoria: Categoria) => setFiltro((f) => ({ ...f, categoria, marca: 'todas', busca: '' }));
  const escolherMarca = (marca: string) => setFiltro((f) => ({ ...f, marca, categoria: 'todas', busca: '' }));

  // A foto clicada vira a foto do modal (View Transitions). Sem suporte ou com movimento reduzido, só abre.
  const abrirProduto = (id: string, origem?: HTMLElement | null) => {
    if (!origem || typeof document.startViewTransition !== 'function' || reduzMovimento()) {
      setProdutoId(id);
      return;
    }
    origem.style.viewTransitionName = 'foto-peca';
    const transicao = document.startViewTransition(() => {
      origem.style.viewTransitionName = '';
      flushSync(() => setProdutoId(id));
    });
    transicao.ready.catch(() => undefined); // transição pulada (outra começou): o modal abre igual
    void transicao.finished.finally(() => {
      origem.style.viewTransitionName = '';
    });
  };

  return (
    <>
      <a className="pular" href="#catalogo">Pular para o catálogo</a>
      <Header busca={filtro.busca} aoBuscar={(busca) => setFiltro((f) => ({ ...f, busca }))} aoEscolherCategoria={escolherCategoria} />
      <main>
        <Hero />
        <Marcas aoEscolher={escolherMarca} />
        <Faixa />
        <Lancamentos aoAbrirProduto={abrirProduto} />
        <Categorias aoEscolher={escolherCategoria} />
        <Destaques aoAbrirProduto={abrirProduto} />
        <Catalogo filtro={filtro} aoMudar={setFiltro} aoAbrirProduto={abrirProduto} />
      </main>
      <Rodape aoEscolherCategoria={escolherCategoria} />

      {produto && <ModalProduto key={produto.id} produto={produto} aoFechar={() => setProdutoId(null)} />}
      {sacolaAberta && <GavetaCarrinho aoFinalizar={() => setCheckout(true)} />}
      {checkout && <Checkout aoFechar={() => setCheckout(false)} />}
    </>
  );
}
