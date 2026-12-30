import './Faixa.css';

const FRASES = ['Retire na loja da Asa Norte', 'Tamanho pelas suas medidas', 'Frete grátis acima de R$\u00a0299', 'Trocas em até 30 dias'];

/** Condições da loja numa linha parada, logo abaixo das marcas. */
export function Faixa() {
  return (
    <section className="faixa conteudo" aria-label="Condições da loja">
      <ul>
        {FRASES.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </section>
  );
}
