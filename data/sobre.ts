export interface SobreGalleryItem {
  id: string;
  alt: string;
  src: string;
  objectPosition?: string;
}

export const SOBRE_CONTENT = {
  title: "Sobre nós",
  subtitle:
    "Estruturamos o marketing da sua empresa, construímos seu posicionamento digital e geramos resultados com conteúdo estratégico personalizado. Estamos em Vitória, no Espírito Santo, com equipe própria e equipamentos para atender empresas de diversos segmentos.",
} as const;

export const SOBRE_HERO_IMAGE: SobreGalleryItem = {
  id: "sede-agencia-criativa",
  alt: "Equipe da Elevato Estratégia trabalhando na sede em Vitória, ES",
  src: "/img/sede/Agência criativa cheia de vida.webp",
  objectPosition: "center 38%",
};

export const SOBRE_MOSAIC_TOP = {
  tallLeft: {
    id: "sede-sala-estrategia",
    alt: "Símbolo iluminado da Elevato Estratégia e porta da Sala de Estratégia",
    src: "/img/sede/sede-sala-estrategia.webp",
    objectPosition: "center center",
  },
  centerTop: {
    id: "sede-equipe-escritorio",
    alt: "Reunião criativa de alinhamento estratégico com a equipe da Elevato",
    src: "/img/sede/Equipe criativa em escritório sofisticado.webp",
    objectPosition: "center 28%",
  },
  centerBottom: {
    id: "sede-ambiente-posicionamento",
    alt: "Ambiente da agência com o manifesto luminoso: Posicionamento vem antes da venda",
    src: "/img/sede/ambiente-3.webp",
    objectPosition: "center center",
  },
  rightTop: {
    id: "sede-sala-reunioes",
    alt: "Sala de reuniões executiva da Elevato Estratégia com iluminação natural",
    src: "/img/sede/sede-sala-reunioes.webp",
    objectPosition: "center center",
  },
  rightBottom: {
    id: "sede-2",
    alt: "Sala de reuniões principal com assinatura Elevato Estratégia na parede",
    src: "/img/sede/sede-2.webp",
    objectPosition: "center 36%",
  },
} as const;

export const SOBRE_MOSAIC_BOTTOM = {
  featureLeft: {
    id: "sede-3",
    alt: "Lounge criativo da sede Elevato Estratégia com poltronas de couro e letreiro iluminado",
    src: "/img/sede/sede-3.webp",
    objectPosition: "center center",
  },
  detailsHorizontal: [
    {
      id: "sede-claquete-estante",
      alt: "Estante com claquete de produção audiovisual, livros e peças de xadrez douradas",
      src: "/img/sede/sede-claquete-estante.webp",
      objectPosition: "center center",
    },
    {
      id: "sede-obras-abstratas",
      alt: "Quadros contemporâneos na parede do escritório da Elevato Estratégia",
      src: "/img/sede/sede-obras-abstratas.webp",
      objectPosition: "center center",
    },
  ],
  detailsVertical: [
    {
      id: "sede-entrada-vidro",
      alt: "Porta de vidro jateado com logotipo da Elevato Estratégia",
      src: "/img/sede/sede-entrada-vidro.webp",
      objectPosition: "center center",
    },
    {
      id: "sede-detalhes-camera",
      alt: "Detalhes da estante com peças de xadrez cromadas, livros de estratégia e câmera clássica",
      src: "/img/sede/sede-detalhes-camera.webp",
      objectPosition: "center 42%",
    },
  ],
  details: [
    {
      id: "sede-claquete-estante",
      alt: "Estante com claquete de produção audiovisual, livros e peças de xadrez douradas",
      src: "/img/sede/sede-claquete-estante.webp",
      objectPosition: "center center",
    },
    {
      id: "sede-detalhes-camera",
      alt: "Detalhes da estante com peças de xadrez cromadas, livros de estratégia e câmera clássica",
      src: "/img/sede/sede-detalhes-camera.webp",
      objectPosition: "center 42%",
    },
    {
      id: "sede-obras-abstratas",
      alt: "Quadros contemporâneos na parede do escritório da Elevato Estratégia",
      src: "/img/sede/sede-obras-abstratas.webp",
      objectPosition: "center center",
    },
    {
      id: "sede-entrada-vidro",
      alt: "Porta de vidro jateado com logotipo da Elevato Estratégia",
      src: "/img/sede/sede-entrada-vidro.webp",
      objectPosition: "center center",
    },
  ],
} as const;

export interface SobreMobileItem extends SobreGalleryItem {
  /** Proporção (largura / altura) exibida no mobile — próxima da proporção real para evitar cortes */
  aspect: number;
}

const [claquete, camera, obras, entradaVidro] = SOBRE_MOSAIC_BOTTOM.details;

// Imagem do Lounge com neon Elevato e manifesto na parede em largura total no mobile
export const SOBRE_MOBILE_LOUNGE: SobreGalleryItem = {
  ...SOBRE_MOSAIC_BOTTOM.featureLeft,
  objectPosition: "center center",
};

// Galeria mobile organizada em seções com proporções nativas reais:
// Bloco 1: Salas executivas e reuniões (2 pares balanceados)
export const SOBRE_MOBILE_ROWS_TOP: SobreMobileItem[][] = [
  [
    { ...SOBRE_MOSAIC_TOP.tallLeft, objectPosition: "center 30%", aspect: 0.82 },
    { ...SOBRE_MOSAIC_TOP.centerTop, aspect: 1.5 },
  ],
  [
    { ...SOBRE_MOSAIC_TOP.centerBottom, aspect: 1.5 },
    { ...SOBRE_MOSAIC_TOP.rightBottom, aspect: 1.5 },
  ],
];

// Bloco 2: Trio vertical de arquitetura & equipamentos (cada uma com ~33vw e proporção nativa vertical ~0.88)
export const SOBRE_MOBILE_ROW_TRIO: SobreMobileItem[] = [
  { ...SOBRE_MOSAIC_TOP.rightTop, objectPosition: "center center", aspect: 0.82 },
  { ...entradaVidro, objectPosition: "center center", aspect: 0.94 },
  { ...camera, objectPosition: "center 42%", aspect: 0.88 },
];

// Bloco 3: Dupla horizontal de cultura, audiovisual e arte (ambas com aspect ~1.5, sem corte lateral)
export const SOBRE_MOBILE_ROW_DUO: SobreMobileItem[] = [
  { ...claquete, objectPosition: "center center", aspect: 1086 / 724 },
  { ...obras, objectPosition: "center center", aspect: 1242 / 800 },
];

// Mantém export legado para compatibilidade
export const SOBRE_MOBILE_GALLERY: SobreMobileItem[][] = [
  ...SOBRE_MOBILE_ROWS_TOP,
  [
    { ...SOBRE_MOSAIC_TOP.rightTop, aspect: 0.82 },
    { ...entradaVidro, aspect: 0.94 },
  ],
  [
    { ...claquete, aspect: 1086 / 724 },
    { ...obras, aspect: 1242 / 800 },
  ],
];
