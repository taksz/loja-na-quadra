import { describe, expect, it } from 'vitest';
import { validarCheckout } from './validar';

const ok = { nome: 'Lia Bastos', email: 'lia@exemplo.com', cep: '70710-900', numero: '12' };

describe('validarCheckout', () => {
  it('aceita dados completos', () => {
    expect(validarCheckout(ok)).toEqual({});
  });

  it('aponta cada campo vazio', () => {
    expect(Object.keys(validarCheckout({ nome: ' ', email: '', cep: '', numero: '' }))).toEqual(['nome', 'email', 'cep', 'numero']);
  });

  it('recusa e-mail sem @ e CEP sem 8 dígitos', () => {
    const e = validarCheckout({ ...ok, email: 'lia.exemplo.com', cep: '7071' });
    expect(e.email).toMatch(/e-mail/i);
    expect(e.cep).toMatch(/8 dígitos/);
  });

  it('aceita CEP sem traço', () => {
    expect(validarCheckout({ ...ok, cep: '70710900' })).toEqual({});
  });
});
