import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { CarrinhoProvider } from './carrinho/CarrinhoProvider';

const montar = () =>
  render(
    <CarrinhoProvider>
      <App />
    </CarrinhoProvider>,
  );

const catalogo = () => within(document.getElementById('catalogo') as HTMLElement);

beforeEach(() => localStorage.clear());

describe('loja', () => {
  it('a busca filtra o catálogo e mostra o estado vazio', async () => {
    const u = userEvent.setup();
    montar();
    await u.type(screen.getByRole('searchbox', { name: 'Buscar peças' }), 'cargo');
    expect(catalogo().getByText('2 peças')).toBeInTheDocument();
    await u.type(screen.getByRole('searchbox'), ' xadrez');
    expect(catalogo().getByText('Nenhuma peça com esse filtro')).toBeInTheDocument();
    await u.click(catalogo().getByRole('button', { name: 'Ver todas as peças' }));
    expect(catalogo().getByText('23 peças')).toBeInTheDocument();
  });

  it('filtra por categoria', async () => {
    const u = userEvent.setup();
    montar();
    await u.click(catalogo().getByRole('button', { name: 'Acessórios' }));
    expect(catalogo().getByText('3 peças')).toBeInTheDocument();
    expect(catalogo().getByRole('button', { name: 'Acessórios' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('pede o tamanho antes de pôr na sacola e depois conta a peça', async () => {
    const u = userEvent.setup();
    montar();
    await u.type(screen.getByRole('searchbox'), 'tommy');
    await u.click(catalogo().getByRole('button', { name: /Camiseta Tommy/ }));
    const modal = within(screen.getByRole('dialog', { name: 'Camiseta Tommy Hilfiger Logo' }));
    expect(modal.getByRole('radio', { name: 'GG, esgotado' })).toBeDisabled();

    await u.click(modal.getByRole('button', { name: 'Adicionar à sacola' }));
    expect(modal.getByRole('alert')).toHaveTextContent('Escolha um tamanho');

    await u.click(modal.getByRole('radio', { name: 'M' }));
    await u.click(modal.getByRole('button', { name: 'Adicionar à sacola' }));
    expect(screen.getByRole('button', { name: 'Abrir sacola, 1 peça' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: /Sacola/ })).toBeInTheDocument();
  });

  it('as medidas recomendam o tamanho e o botão marca', async () => {
    const u = userEvent.setup();
    montar();
    await u.type(screen.getByRole('searchbox'), 'tommy');
    await u.click(catalogo().getByRole('button', { name: /Camiseta Tommy/ }));
    const modal = within(screen.getByRole('dialog', { name: 'Camiseta Tommy Hilfiger Logo' }));

    await u.click(modal.getByRole('button', { name: 'Descobrir meu tamanho' }));
    expect(modal.getByRole('slider', { name: 'Altura' })).toHaveFocus();
    expect(modal.getByRole('button', { name: 'Fechar as medidas' })).toHaveAttribute('aria-expanded', 'true');

    fireEvent.change(modal.getByRole('slider', { name: 'Peito' }), { target: { value: '106' } });
    fireEvent.change(modal.getByRole('slider', { name: 'Cintura' }), { target: { value: '92' } });
    expect(modal.getByText('Tamanho recomendado: G. Fica certo no peito e na cintura.')).toBeInTheDocument();

    await u.click(modal.getByRole('button', { name: 'Usar este tamanho' }));
    expect(modal.getByRole('radio', { name: 'G' })).toBeChecked();
    expect(modal.getByRole('button', { name: 'Usar este tamanho' })).toHaveAttribute('aria-disabled', 'true');
    expect(JSON.parse(localStorage.getItem('quadra:medidas') ?? '{}')).toMatchObject({ peito: 106, cintura: 92 });
  });

  it('acessório não pede medidas', async () => {
    const u = userEvent.setup();
    montar();
    await u.type(screen.getByRole('searchbox'), 'sutro');
    await u.click(catalogo().getByRole('button', { name: /Óculos Oakley Sutro/ }));
    const modal = within(screen.getByRole('dialog', { name: 'Óculos Oakley Sutro' }));
    expect(modal.queryByRole('button', { name: /meu tamanho/i })).not.toBeInTheDocument();
  });

  it('altera a quantidade na sacola e simula o checkout', async () => {
    localStorage.setItem('quadra:carrinho', JSON.stringify([{ produtoId: 'calca-cargo-oliva', cor: 'oliva', tamanho: '42', qtd: 1 }]));
    const u = userEvent.setup();
    montar();
    await u.click(screen.getByRole('button', { name: /Abrir sacola/ }));
    const sacola = within(screen.getByRole('dialog', { name: /Sacola/ }));
    expect(sacola.getByText(/Faltam/)).toBeInTheDocument();
    await u.click(sacola.getByRole('button', { name: 'Aumentar' }));
    expect(sacola.getByText('Seu frete é grátis')).toBeInTheDocument();

    await u.click(sacola.getByRole('button', { name: 'Finalizar compra' }));
    const checkout = within(screen.getByRole('dialog', { name: 'Finalizar compra' }));
    await u.click(checkout.getByRole('button', { name: 'Confirmar pedido simulado' }));
    expect(checkout.getByText('Escreva seu nome')).toBeInTheDocument();
    expect(checkout.getByLabelText('Nome')).toHaveFocus();

    await u.type(checkout.getByLabelText('Nome'), 'Lia Bastos');
    await u.type(checkout.getByLabelText('E-mail'), 'lia@exemplo.com');
    await u.type(checkout.getByLabelText('CEP'), '70710-900');
    await u.type(checkout.getByLabelText('Número'), '12');
    await u.click(checkout.getByRole('button', { name: 'Confirmar pedido simulado' }));

    expect(screen.getByRole('heading', { name: 'Pedido simulado' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir sacola, 0 peças' })).toBeInTheDocument();
  });

  it('remover da sacola leva o foco ao título e mostra o estado vazio', async () => {
    localStorage.setItem('quadra:carrinho', JSON.stringify([{ produtoId: 'bone-nike', cor: 'vermelho', tamanho: 'Único', qtd: 1 }]));
    const u = userEvent.setup();
    montar();
    await u.click(screen.getByRole('button', { name: /Abrir sacola/ }));
    const sacola = within(screen.getByRole('dialog', { name: /Sacola/ }));
    await u.click(sacola.getByRole('button', { name: /Remover Boné Nike Heritage86/ }));
    expect(sacola.getByRole('heading', { name: /Sacola/ })).toHaveFocus();
    expect(sacola.getByText('Sua sacola está vazia')).toBeInTheDocument();
  });
});
