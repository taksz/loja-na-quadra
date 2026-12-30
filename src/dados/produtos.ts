import type { Cor, Foto, Produto } from './tipos';

const cor = (id: string, nome: string, hex: string): Cor => ({ id, nome, hex });
const PRETO = cor('preto', 'Preto', '#1d1e20');
const BRANCO = cor('branco', 'Branco', '#f2f1ee');
const CINZA = cor('cinza', 'Cinza', '#8d9093');
const MARINHO = cor('marinho', 'Marinho', '#1f2a44');
const VERMELHO = cor('vermelho', 'Vermelho', '#b3272d');

/** Foto em public/fotos (960 px e versão -p com 480 px). */
const foto = (arquivo: string, alt: string, largura: number, altura: number, extra: Partial<Foto> = {}): Foto => ({
  arquivo,
  alt,
  largura,
  altura,
  ...extra,
});

const ROUPA = ['P', 'M', 'G', 'GG'];
const CALCA = ['38', '40', '42', '44', '46'];
const TENIS = ['38', '39', '40', '41', '42', '43', '44'];
const UNICO = ['Único'];

export const PRODUTOS: Produto[] = [
  {
    id: 'camiseta-tommy', nome: 'Camiseta Tommy Hilfiger Logo', marca: 'Tommy Hilfiger', categoria: 'camisetas', tipo: 'camiseta',
    preco: 24900, cores: [MARINHO], tamanhos: ROUPA, esgotados: ['GG'], destaque: true, chegada: '2026-12-02',
    fotos: [
      foto('camiseta-tommy-1', 'Homem de camiseta marinho com a assinatura Tommy Hilfiger no peito', 960, 1440),
      foto('camiseta-tommy-2', 'Mulher de camiseta marinho Tommy Hilfiger encostada numa parede clara', 960, 539),
    ],
    descricao: 'Malha de algodão com a assinatura bordada no peito. Corte reto, gola careca firme.',
    detalhes: ['100% algodão', 'Logo bordado', 'Modelagem regular'],
  },
  {
    id: 'camiseta-adidas-trefoil', nome: 'Camiseta Adidas Trefoil', marca: 'Adidas', categoria: 'camisetas', tipo: 'camiseta',
    preco: 21900, cores: [BRANCO], tamanhos: ROUPA, esgotados: [], destaque: true, chegada: '2026-11-28',
    fotos: [
      foto('camiseta-adidas-trefoil-1', 'Homem de camiseta branca com o trevo da Adidas estampado em preto', 960, 1440),
      foto('camiseta-adidas-trefoil-2', 'Detalhe do trevo da Adidas bordado na malha branca', 960, 640),
    ],
    descricao: 'O trevo clássico da Adidas Originals em malha branca pesada.',
    detalhes: ['100% algodão', 'Estampa frontal', 'Modelagem regular'],
  },
  {
    id: 'camiseta-nike-air', nome: 'Camiseta Nike Sportswear Air', marca: 'Nike', categoria: 'camisetas', tipo: 'camiseta',
    preco: 19900, cores: [cor('azul-claro', 'Azul-claro', '#a9c4d8')], tamanhos: ROUPA, esgotados: [], destaque: false, chegada: '2026-10-14',
    fotos: [foto('camiseta-nike-air-1', 'Camiseta azul-claro com o swoosh e a palavra Air em preto', 960, 640)],
    descricao: 'Swoosh grande e a palavra Air em preto sobre o azul-claro. Malha leve para o calor da seca.',
    detalhes: ['100% algodão', 'Estampa em silk', 'Modelagem regular'],
  },
  {
    id: 'camiseta-nike-sportswear', nome: 'Camiseta Nike Sportswear Cinza', marca: 'Nike', categoria: 'camisetas', tipo: 'camiseta',
    preco: 17900, cores: [CINZA], tamanhos: ROUPA, esgotados: ['P'], destaque: false, chegada: '2026-12-10',
    fotos: [foto('camiseta-nike-cinza-1', 'Homem de camiseta cinza com NIKE escrito em branco no peito', 960, 1280)],
    descricao: 'Básica cinza com o nome da marca em branco no peito.',
    detalhes: ['Algodão e poliéster', 'Estampa frontal', 'Modelagem regular'],
  },
  {
    id: 'camiseta-new-balance', nome: 'Camiseta New Balance Sport Club', marca: 'New Balance', categoria: 'camisetas', tipo: 'camiseta',
    preco: 18900, cores: [PRETO], tamanhos: ROUPA, esgotados: [], destaque: false, chegada: '2026-12-18',
    fotos: [foto('camiseta-new-balance-1', 'Pessoa de costas numa rua com camiseta preta New Balance Sport Club', 960, 1440)],
    descricao: 'Preta, com o brasão do Sport Club estampado nas costas.',
    detalhes: ['100% algodão', 'Estampa nas costas', 'Modelagem ampla'],
  },
  {
    id: 'jaqueta-nike-tech', nome: 'Jaqueta Nike Tech Fleece', marca: 'Nike', categoria: 'moletons', tipo: 'moletom',
    preco: 89900, cores: [BRANCO, PRETO], tamanhos: ROUPA, esgotados: [], destaque: true, chegada: '2026-12-12',
    fotos: [
      foto('jaqueta-nike-tech-1', 'Rapaz de jaqueta Nike Tech Fleece branca com detalhes pretos', 960, 1440, { cor: 'branco' }),
      foto('jaqueta-nike-tech-2', 'Rapaz de jaqueta Nike Tech Fleece preta numa escada', 960, 1441, { cor: 'preto' }),
    ],
    descricao: 'O tecido Tech Fleece: leve, quente e com caimento estruturado. Zíper inteiro e capuz.',
    detalhes: ['Algodão e poliéster', 'Zíper na frente e no bolso', 'Modelagem slim'],
  },
  {
    id: 'moletom-nike-club', nome: 'Moletom Nike Club Fleece', marca: 'Nike', categoria: 'moletons', tipo: 'moletom',
    preco: 39900, cores: [PRETO], tamanhos: ROUPA, esgotados: [], destaque: true, chegada: '2026-09-20',
    fotos: [
      foto('moletom-nike-club-1', 'Homem de moletom preto Nike com capuz encostado numa parede', 960, 1439),
      foto('moletom-nike-club-2', 'Homem de moletom preto Nike contra o céu azul', 960, 1438),
    ],
    descricao: 'Moletom com capuz e swoosh pequeno no peito. Felpado por dentro.',
    detalhes: ['Algodão e poliéster', 'Bolso canguru', 'Capuz com cordão'],
  },
  {
    id: 'moletom-nike-agua', nome: 'Moletom Nike Verde-água', marca: 'Nike', categoria: 'moletons', tipo: 'moletom',
    preco: 37900, precoAntigo: 44900, cores: [cor('verde-agua', 'Verde-água', '#3f7f86')], tamanhos: ROUPA, esgotados: ['GG'],
    destaque: false, chegada: '2026-08-04',
    fotos: [foto('moletom-nike-agua-1', 'Mulher de moletom verde-água com NIKE escrito no peito', 960, 1280)],
    descricao: 'Verde-água com o nome da marca contornado no peito. Ombro levemente caído.',
    detalhes: ['Algodão e poliéster', 'Punho e barra canelados', 'Modelagem ampla'],
  },
  {
    id: 'jaqueta-adidas-firebird', nome: 'Jaqueta Adidas Firebird', marca: 'Adidas', categoria: 'moletons', tipo: 'moletom',
    preco: 49900, cores: [VERMELHO], tamanhos: ROUPA, esgotados: [], destaque: false, chegada: '2026-11-30',
    fotos: [
      foto('jaqueta-adidas-firebird-1', 'Homem de jaqueta Adidas vermelha com as três listras brancas', 960, 1439),
      foto('jaqueta-adidas-firebird-2', 'Homem de jaqueta Adidas vermelha e calça roxa sentado numa grade', 960, 1439),
    ],
    descricao: 'Jaqueta de treino com as três listras nas mangas e gola alta.',
    detalhes: ['100% poliéster reciclado', 'Zíper inteiro', 'Bolsos laterais'],
  },
  {
    id: 'jaqueta-adidas-originals', nome: 'Jaqueta Adidas Originals Verde', marca: 'Adidas', categoria: 'moletons', tipo: 'moletom',
    preco: 52900, cores: [cor('verde', 'Verde e preto', '#24553b')], tamanhos: ROUPA, esgotados: ['P'], destaque: false, chegada: '2026-12-15',
    fotos: [foto('jaqueta-adidas-originals-1', 'Homem de jaqueta Adidas Originals verde e preta debaixo de um viaduto', 960, 640)],
    descricao: 'Verde e preta, com o trevo no peito. Recorte de jaqueta de treino dos anos 90.',
    detalhes: ['100% poliéster', 'Trevo bordado', 'Modelagem regular'],
  },
  {
    id: 'jaqueta-tnf-nuptse', nome: 'Jaqueta The North Face Nuptse', marca: 'The North Face', categoria: 'moletons', tipo: 'moletom',
    preco: 149900, cores: [cor('amarelo', 'Amarelo e preto', '#e0a526')], tamanhos: ROUPA, esgotados: [], destaque: true, chegada: '2026-11-26',
    fotos: [
      foto('jaqueta-tnf-nuptse-1', 'Jaqueta The North Face Nuptse amarela e preta com o logo branco', 960, 640),
      foto('jaqueta-tnf-nuptse-2', 'Detalhe do logo The North Face no ombro de uma jaqueta preta e amarela', 960, 640),
    ],
    descricao: 'A puffer de gomos largos em amarelo e preto. Enchimento de pluma e capuz guardado na gola.',
    detalhes: ['Enchimento de pluma', 'Capuz guardado na gola', 'Modelagem ampla'],
  },
  {
    id: 'jaqueta-tommy-puffer', nome: 'Jaqueta Puffer Tommy Hilfiger', marca: 'Tommy Hilfiger', categoria: 'moletons', tipo: 'moletom',
    preco: 99900, precoAntigo: 129900, cores: [cor('azul', 'Azul', '#2f6db5')], tamanhos: ROUPA, esgotados: [], destaque: false, chegada: '2026-07-10',
    fotos: [foto('jaqueta-tommy-puffer-1', 'Homem de jaqueta puffer azul Tommy Hilfiger numa rua', 960, 640)],
    descricao: 'Puffer azul com a bandeira da marca no peito. Leve para dobrar na mochila.',
    detalhes: ['Enchimento sintético', 'Bolsos com zíper', 'Modelagem regular'],
  },
  {
    id: 'calca-adidas-trefoil', nome: 'Calça Adidas Trefoil Moletom', marca: 'Adidas', categoria: 'calcas', tipo: 'calca',
    preco: 34900, cores: [cor('mescla', 'Cinza mescla', '#a7a8aa')], tamanhos: CALCA, esgotados: [], destaque: false, chegada: '2026-10-02',
    fotos: [foto('calca-adidas-trefoil-1', 'Calça de moletom cinza mescla com o trevo da Adidas na perna', 960, 1440)],
    descricao: 'Moletom cinza mescla com o trevo grande estampado na perna. Cós com elástico e cordão.',
    detalhes: ['Algodão e poliéster', 'Cós com cordão', 'Barra com punho'],
  },
  {
    id: 'calca-cargo-camuflada', nome: 'Calça Cargo Camuflada', marca: 'Quadra', categoria: 'calcas', tipo: 'calca',
    preco: 27900, cores: [cor('camuflado', 'Camuflado', '#7b7350')], tamanhos: CALCA, esgotados: ['38'], destaque: false, chegada: '2026-11-25',
    fotos: [foto('calca-cargo-camuflada-1', 'Homem de camiseta preta e calça cargo camuflada contra um fundo azul', 960, 1440)],
    descricao: 'Da nossa linha própria: sarja camuflada, bolsos laterais e modelagem larga.',
    detalhes: ['100% algodão', 'Seis bolsos', 'Modelagem larga'],
  },
  {
    id: 'calca-cargo-oliva', nome: 'Calça Cargo Oliva', marca: 'Quadra', categoria: 'calcas', tipo: 'calca',
    preco: 25900, cores: [cor('oliva', 'Oliva', '#5f6146')], tamanhos: CALCA, esgotados: ['46'], destaque: true, chegada: '2026-09-15',
    fotos: [foto('calca-cargo-oliva-1', 'Pessoa de conjunto oliva com calça cargo num estacionamento', 960, 1440)],
    descricao: 'Da nossa linha própria: cargo oliva em sarja pesada, com regulagem na barra.',
    detalhes: ['100% algodão', 'Regulagem na barra', 'Modelagem reta'],
  },
  {
    id: 'tenis-air-force', nome: "Tênis Nike Air Force 1 '07", marca: 'Nike', categoria: 'tenis', tipo: 'tenis',
    preco: 79900, cores: [BRANCO, cor('branco-vermelho', 'Branco e vermelho', '#c43c3c')], tamanhos: TENIS, esgotados: ['44'],
    destaque: true, chegada: '2026-10-20',
    fotos: [
      foto('tenis-af1-branco-1', 'Nike Air Force 1 todo branco sobre roupas pretas', 960, 1200, { cor: 'branco' }),
      foto('tenis-af1-branco-2', 'Par de Nike Air Force 1 brancos no ar', 960, 1440, { cor: 'branco' }),
      foto('tenis-af1-vermelho-1', 'Nike Air Force 1 branco com detalhes vermelhos sobre fundo vermelho', 960, 1440, { cor: 'branco-vermelho' }),
    ],
    descricao: 'O clássico de quadra desde 1982. Couro branco e o amortecimento Air no solado.',
    detalhes: ['Cabedal em couro', 'Amortecimento Air', 'Solado de borracha'],
  },
  {
    id: 'tenis-samba', nome: 'Tênis Adidas Samba OG', marca: 'Adidas', categoria: 'tenis', tipo: 'tenis',
    preco: 69900, cores: [cor('preto', 'Branco e preto', '#1d1e20'), cor('verde', 'Branco e verde', '#2e7d4f')], tamanhos: TENIS,
    esgotados: ['38'], destaque: true, chegada: '2026-12-05',
    fotos: [
      foto('tenis-samba-preto-1', 'Adidas Samba branco com listras pretas sobre madeira', 960, 539, { cor: 'preto' }),
      foto('tenis-samba-preto-2', 'Par de Adidas Samba branco e preto com sola de borracha', 960, 572, { cor: 'preto' }),
      foto('tenis-samba-verde-1', 'Adidas Samba branco com listras verdes', 960, 1440, { cor: 'verde' }),
    ],
    descricao: 'Couro macio, biqueira em camurça e sola de borracha. Nasceu no futsal.',
    detalhes: ['Cabedal em couro', 'Biqueira em camurça', 'Sola de borracha'],
  },
  {
    id: 'tenis-jordan-4', nome: 'Tênis Air Jordan 4 Retro', marca: 'Jordan', categoria: 'tenis', tipo: 'tenis',
    preco: 149900, cores: [cor('cinza', 'Branco e cinza', '#b9bbbd')], tamanhos: TENIS, esgotados: ['39', '40'], destaque: true, chegada: '2026-12-20',
    fotos: [foto('tenis-jordan4-1', 'Par de Air Jordan 4 branco e cinza sobre fundo claro', 960, 1411)],
    descricao: 'Retrô de 1989 com as asas laterais e a tela na lateral. Branco e cinza.',
    detalhes: ['Cabedal em couro e tela', 'Amortecimento Air', 'Solado de borracha'],
  },
  {
    id: 'tenis-jordan-1-low', nome: 'Tênis Air Jordan 1 Low', marca: 'Jordan', categoria: 'tenis', tipo: 'tenis',
    preco: 89900, cores: [cor('vermelho', 'Branco e vermelho', '#b3272d')], tamanhos: TENIS, esgotados: [], destaque: false, chegada: '2026-11-02',
    fotos: [foto('tenis-jordan1-low-1', 'Air Jordan 1 Low branco, vermelho e preto', 960, 1391)],
    descricao: 'O cano baixo do Jordan 1, em branco, vermelho e preto.',
    detalhes: ['Cabedal em couro', 'Amortecimento Air', 'Solado de borracha'],
  },
  {
    id: 'tenis-new-balance', nome: 'Tênis New Balance Cinza', marca: 'New Balance', categoria: 'tenis', tipo: 'tenis',
    preco: 79900, precoAntigo: 89900, cores: [CINZA], tamanhos: TENIS, esgotados: [], destaque: false, chegada: '2026-06-28',
    fotos: [foto('tenis-new-balance-1', 'Tênis New Balance cinza de corrida sobre fundo branco', 960, 1440)],
    descricao: 'Camurça e tela em tons de cinza, com o N na lateral. Confortável para o dia todo.',
    detalhes: ['Camurça e tela', 'Entressola com amortecimento', 'Solado de borracha'],
  },
  {
    id: 'bone-nike', nome: 'Boné Nike Heritage86', marca: 'Nike', categoria: 'acessorios', tipo: 'bone',
    preco: 12900, cores: [VERMELHO, BRANCO], tamanhos: UNICO, esgotados: [], destaque: true, chegada: '2026-10-10',
    fotos: [
      foto('bone-nike-vermelho-1', 'Mulher de boné Nike vermelho com swoosh branco', 960, 1440, { cor: 'vermelho' }),
      foto('bone-nike-branco-1', 'Boné Nike branco com swoosh preto sobre folhas', 960, 1706, { cor: 'branco' }),
    ],
    descricao: 'Aba curva e swoosh bordado. Regulagem na parte de trás.',
    detalhes: ['100% algodão', 'Swoosh bordado', 'Regulagem em metal'],
  },
  {
    id: 'oculos-oakley-sutro', nome: 'Óculos Oakley Sutro', marca: 'Oakley', categoria: 'acessorios', tipo: 'oculos',
    preco: 89900, cores: [cor('amarela', 'Lente amarela', '#d9a521')], tamanhos: UNICO, esgotados: [], destaque: false, chegada: '2026-12-08',
    fotos: [foto('oculos-oakley-sutro-1', 'Homem usando óculos Oakley Sutro de lente amarela espelhada', 960, 640)],
    descricao: 'Lente única espelhada em amarelo, a cara do ciclismo de rua. Proteção UV total.',
    detalhes: ['Lente Prizm', 'Proteção UV400', 'Armação O Matter'],
  },
  {
    id: 'oculos-oakley-holbrook', nome: 'Óculos Oakley Holbrook', marca: 'Oakley', categoria: 'acessorios', tipo: 'oculos',
    preco: 79900, cores: [cor('laranja', 'Lente laranja', '#d8731e')], tamanhos: UNICO, esgotados: [], destaque: false, chegada: '2026-09-01',
    fotos: [foto('oculos-oakley-holbrook-1', 'Óculos Oakley Holbrook de lente laranja apoiado numa pedra ao pôr do sol', 960, 1440)],
    descricao: 'Armação quadrada clássica e lente laranja para o sol forte do cerrado.',
    detalhes: ['Lente Prizm', 'Proteção UV400', 'Armação O Matter'],
  },
];

export const CATALOGO: ReadonlyMap<string, Produto> = new Map(PRODUTOS.map((p) => [p.id, p]));

/** Marcas na ordem em que aparecem na loja (a linha própria fica por último). */
export const MARCAS: readonly string[] = [...new Set(PRODUTOS.map((p) => p.marca))].sort((a, b) =>
  a === 'Quadra' ? 1 : b === 'Quadra' ? -1 : a.localeCompare(b, 'pt-BR'),
);
