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
      objectPosition: "center center",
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

// 10 imagens organizadas em 5 pares simétricos para o grid mobile (< lg)
// Garantindo fechamento 100% equilibrado (2 colunas × 5 linhas) sem sobrar nenhuma lacuna ou espaço vazio
export const SOBRE_MOBILE_GALLERY: SobreGalleryItem[] = [
  { ...SOBRE_MOSAIC_TOP.tallLeft, objectPosition: "center top" },
  SOBRE_MOSAIC_TOP.centerTop,
  SOBRE_MOSAIC_TOP.centerBottom,
  SOBRE_MOSAIC_TOP.rightTop,
  SOBRE_MOSAIC_TOP.rightBottom,
  SOBRE_MOSAIC_BOTTOM.featureLeft,
  ...SOBRE_MOSAIC_BOTTOM.details,
];
