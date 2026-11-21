export interface SobreGalleryItem {
  id: string;
  alt: string;
  /** Caminho da imagem em /public */
  src?: string;
  /** Alinhamento do enquadramento da imagem (object-position) */
  objectPosition?: string;
}

export const SOBRE_CONTENT = {
  title: "Sobre nós",
  subtitle:
    "Estruturamos o marketing da sua empresa, construímos seu posicionamento digital e geramos resultados com conteúdo estratégico personalizado. Estamos em Vitória, no Espírito Santo, com equipe própria e equipamentos para atender empresas de diversos segmentos.",
  scrollHint: "Role para conhecer",
} as const;

export const SOBRE_GALLERY_ITEMS: readonly SobreGalleryItem[] = [
  {
    id: "sede-2",
    alt: "Sede da agência Elevato Estratégia",
    src: "/img/sede/sede-2.webp",
    objectPosition: "center center",
  },
  {
    id: "sede-agencia-criativa",
    alt: "Agência criativa cheia de vida - Elevato Estratégia",
    src: "/img/sede/Agência criativa cheia de vida.webp",
    objectPosition: "center center",
  },
  {
    id: "sede-3",
    alt: "Ambiente da sede Elevato Estratégia",
    src: "/img/sede/sede-3.webp",
    objectPosition: "center center",
  },
  {
    id: "sede-equipe-escritorio",
    alt: "Equipe criativa em escritório sofisticado - Elevato Estratégia",
    src: "/img/sede/Equipe criativa em escritório sofisticado.webp",
    objectPosition: "center center",
  },
];
