export interface SobreGalleryItem {
  id: string;
  alt: string;
  /** Caminho da imagem em /public */
  src?: string;
  /** Alinhamento do enquadramento da imagem (object-position) */
  objectPosition?: string;
}

export const SOBRE_CONTENT = {
  title: "SOBRE NÓS",
  subtitle:
    "Estruturamos o marketing da sua empresa, construímos seu posicionamento digital e geramos resultados com conteúdo estratégico personalizado. Estamos em Vitória, no Espírito Santo, com equipe própria e equipamentos para atender empresas de diversos segmentos.",
  scrollHint: "Role para conhecer",
} as const;

export const SOBRE_GALLERY_ITEMS: readonly SobreGalleryItem[] = [
  {
    id: "sede-agencia-criativa",
    alt: "Agência criativa cheia de vida - Elevato Estratégia",
    src: "/img/sede/Agência criativa cheia de vida.webp",
    objectPosition: "center center",
  },
  {
    id: "sede-ambiente-2",
    alt: "Ambiente da agência Elevato Estratégia",
    src: "/img/sede/Ambiente 2.webp",
    objectPosition: "center 22%",
  },
  {
    id: "sede-entrada-vidro",
    alt: "Entrada de vidro Elevato iluminada",
    src: "/img/sede/Entrada de vidro Elevato iluminada.webp",
  },
  {
    id: "sede-equipe-escritorio",
    alt: "Equipe criativa em escritório sofisticado - Elevato Estratégia",
    src: "/img/sede/Equipe criativa em escritório sofisticado.webp",
  },
  {
    id: "sede-interior-luz-natural",
    alt: "Interior sofisticado em luz natural",
    src: "/img/sede/Interior sofisticado em luz natural (1).webp",
  },
];
