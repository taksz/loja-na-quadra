export interface DadosCheckout {
  nome: string;
  email: string;
  cep: string;
  numero: string;
}

export type Erros = Partial<Record<keyof DadosCheckout, string>>;

export function validarCheckout(d: DadosCheckout): Erros {
  const erros: Erros = {};
  if (!d.nome.trim()) erros.nome = 'Escreva seu nome';
  if (!d.email.trim()) erros.email = 'Escreva seu e-mail';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) erros.email = 'Esse e-mail não parece certo';
  const cep = d.cep.replace(/\D/g, '');
  if (!d.cep.trim()) erros.cep = 'Escreva o CEP';
  else if (cep.length !== 8) erros.cep = 'O CEP tem 8 dígitos';
  if (!d.numero.trim()) erros.numero = 'Escreva o número';
  return erros;
}
