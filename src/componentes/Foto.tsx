import { enderecosDaFoto } from '../dados/fotos';
import type { Foto as DadosFoto } from '../dados/tipos';

interface Props {
  foto: DadosFoto;
  /** Largura em que a foto aparece, para o navegador escolher 480 ou 960 px. */
  tamanhos: string;
  className?: string;
  /** Foto visível logo ao abrir: carrega sem esperar a rolagem. */
  prioridade?: boolean;
  /** Foto repetida ao lado do nome: o leitor de tela pula. */
  decorativa?: boolean;
}

export function Foto({ foto, tamanhos, className, prioridade, decorativa }: Props) {
  const { src, srcSet } = enderecosDaFoto(foto);
  return (
    <img
      className={className}
      src={src}
      srcSet={srcSet}
      sizes={tamanhos}
      width={foto.largura}
      height={foto.altura}
      alt={decorativa ? '' : foto.alt}
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      style={foto.foco ? { objectPosition: foto.foco } : undefined}
    />
  );
}
