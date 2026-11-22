export type PortfolioCategory = "artes" | "identidade-visual" | "videos-institucionais";

export interface PortfolioArtPiece {
  id: string;
  type: string; // Ex: "Carrossel", "Stories", "Estático", "Capa", "Anúncio"
  title?: string;
  description?: string;
  /** Caminho da imagem principal em /public. */
  image?: string;
  /** Lista de imagens/slides para carrosséis ou coleções de criativos. */
  images?: readonly string[];
}

export interface PortfolioNicheCluster {
  id: string;
  niche: string; // Ex: "Saúde & Estética"
  client: string; // Ex: "Lumina Estética"
  summary: string;
  accent: string;
  surfaceTint: string;
  pieces: readonly PortfolioArtPiece[];
}

export interface BrandApplicationItem {
  id: string;
  label: string;
  caption: string;
  /** Caminho da imagem em /public (ex.: "/img/portfolio/identidade-visual/marca-01/app-01.jpg") */
  image?: string;
  /** Estilo visual do placeholder quando a imagem ainda não foi definida */
  variant: "mark" | "stationery" | "social" | "packaging" | "signage";
}

export interface BrandIdentityProject {
  id: string;
  client: string;
  segment: string;
  summary: string;
  palette: readonly string[];
  deliverables: readonly string[];
  /** Marca principal + aplicações agrupadas por projeto */
  applications: readonly BrandApplicationItem[];
}

export interface ClientFeedItem {
  id: string;
  client: string;
  segment: string;
  handle: string;
  bio: string;
  postsCount: string;
  followersCount: string;
  /** Caminho da captura completa do perfil em /public (ex.: "/img/portfolio/feeds/cliente-01.jpg") */
  screenshot?: string;
  /** Cores de destaque para o preview editorial enquanto o print final não é inserido */
  accent: string;
  secondaryAccent: string;
  highlights: readonly string[];
}

export const PORTFOLIO_DESIGN_CONTENT = {
  title: "Portfólio",
  subtitle:
    "Peças criadas com direção criativa estratégica, projetos completos de identidade visual e produções audiovisuais institucionais.",
  tabs: [
    {
      id: "artes" as const,
      label: "Artes",
      description: "Peças criadas para campanhas, lançamentos e presença digital.",
    },
    {
      id: "identidade-visual" as const,
      label: "Identidade visual",
      description: "Marca e suas aplicações agrupadas por projeto para ver o conjunto.",
    },
    {
      id: "videos-institucionais" as const,
      label: "Audiovisual",
      description: "Produções audiovisuais cinematográficas para fortalecer marcas.",
    },
  ],
} as const;

export const PORTFOLIO_NICHES: readonly PortfolioNicheCluster[] = [
  {
    "id": "nicho-transportadora",
    "niche": "Transportadora",
    "client": "Rota Express Logística",
    "summary": "Campanhas de frota, pontualidade e segurança em transporte rodoviário e logística integrada.",
    "accent": "#F97316",
    "surfaceTint": "#1C120C",
    "pieces": [
      {
        "id": "trans-c1",
        "type": "Carrossel Frota & Agilidade",
        "images": [
          "/img/portfolio/arte/Transportadora/Carrossel 1/25-11 A.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 1/25-11 B.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 1/25-11 C.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 1/25-11 D.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 1/25-11 E.webp"
        ]
      },
      {
        "id": "trans-c2",
        "type": "Carrossel Logística Integrada",
        "images": [
          "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 A.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 B.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 C.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 D.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 E.webp"
        ]
      },
      {
        "id": "trans-c3",
        "type": "Carrossel Pontualidade",
        "images": [
          "/img/portfolio/arte/Transportadora/Carrossel 3/11-11 A.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 3/11-11 B.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 3/11-11 C.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 3/11-11 D.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 3/11-11 E.webp"
        ]
      },
      {
        "id": "trans-c4",
        "type": "Carrossel Segurança de Cargas",
        "images": [
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 A.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 B.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 C.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 D.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 E.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-inteligencia-grafica",
    "niche": "Gráfica",
    "client": "Integra Inteligência Gráfica",
    "summary": "Branding e apresentação de soluções de impressão, acabamentos nobres e grandes formatos.",
    "accent": "#8B5CF6",
    "surfaceTint": "#140F24",
    "pieces": [
      {
        "id": "graf-c1",
        "type": "Carrossel Soluções Gráficas",
        "images": [
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_01 (2) (1).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_02 (2) (1).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_03 (2) (1).webp"
        ]
      },
      {
        "id": "graf-c2",
        "type": "Carrossel Grandes Formatos",
        "images": [
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_01 (3).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_02 (3).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_03 (3).webp"
        ]
      },
      {
        "id": "graf-c3",
        "type": "Carrossel Impressão Premium",
        "images": [
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_01 (5).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_02 (5).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_03.jpg.webp"
        ]
      },
      {
        "id": "graf-e1",
        "type": "Arte Institucional",
        "image": "/img/portfolio/arte/Inteligência Gráfica/Estático/Não-é-apenas-impressão.webp"
      },
      {
        "id": "graf-e2",
        "type": "Arte Identidade & Cores",
        "image": "/img/portfolio/arte/Inteligência Gráfica/Estático/Change_logo_to_green_question_2K_20261015093107.webp"
      }
    ]
  },
  {
    "id": "nicho-treinamento-canino",
    "niche": "Adestramento de Cães",
    "client": "Nikko's Way Dog Training (USA)",
    "summary": "Direção criativa internacional para adestramento profissional e comportamento canino na Flórida.",
    "accent": "#0EA5E9",
    "surfaceTint": "#0C1720",
    "pieces": [
      {
        "id": "canino-c1",
        "type": "Carrossel Mitos do Adestramento",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 1/[CARROSSEL]-The-myths-of-dog-training-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 1/[CARROSSEL]-The-myths-of-dog-training-Nikko_s-Way_02.webp"
        ]
      },
      {
        "id": "canino-c2",
        "type": "Carrossel Melhores Cães de Proteção",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_02.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_03.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_04.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_05.webp"
        ]
      },
      {
        "id": "canino-c3",
        "type": "Carrossel Sinais de Medo",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_02.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_03.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_04.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_05.webp"
        ]
      },
      {
        "id": "canino-c4",
        "type": "Carrossel Férias com seu Pet",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_02.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_03.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_04.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_05.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_06.webp"
        ]
      },
      {
        "id": "canino-c5",
        "type": "Carrossel Mordidas de Filhote",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 5/[CARROSSEL]-What-to-do-when-your-puppy-won_t-stop-biting-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 5/[CARROSSEL]-What-to-do-when-your-puppy-won_t-stop-biting-Nikko_s-Way_02.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 5/[CARROSSEL]-What-to-do-when-your-puppy-won_t-stop-biting-Nikko_s-Way_03.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 5/[CARROSSEL]-What-to-do-when-your-puppy-won_t-stop-biting-Nikko_s-Way_04.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 5/[CARROSSEL]-What-to-do-when-your-puppy-won_t-stop-biting-Nikko_s-Way_05.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 5/[CARROSSEL]-What-to-do-when-your-puppy-won_t-stop-biting-Nikko_s-Way_06.webp"
        ]
      },
      {
        "id": "canino-e1",
        "type": "Arte Passeio e Necessidades",
        "image": "/img/portfolio/arte/USA - Treinamento Canino/Estático 6/[ARTE]-Do-you-know-why-your-dog-needs-a-walk-Nikko_s-Way.webp"
      },
      {
        "id": "canino-e2",
        "type": "Arte Por Que Treinar",
        "image": "/img/portfolio/arte/USA - Treinamento Canino/Estático 7/[ARTE]-Why-train-Nikko_s-Way.webp"
      },
      {
        "id": "canino-e3",
        "type": "Arte Estímulo e Olfato",
        "image": "/img/portfolio/arte/USA - Treinamento Canino/Estático 8/[ARTE]-Let-your-dog-sniff-Nikko_s-Way.webp"
      }
    ]
  },
  {
    "id": "nicho-moveis",
    "niche": "Móveis e Decoração",
    "client": "Ampla Planejados",
    "summary": "Móveis planejados sob medida, marcenaria de alto padrão e design de interiores refinado.",
    "accent": "#EAB308",
    "surfaceTint": "#1B170B",
    "pieces": [
      {
        "id": "mov-c1",
        "type": "Carrossel O Estilo que Você Admira",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 1/o-estilo-que-voce-admira_02.webp",
          "/img/portfolio/arte/Móveis/Carrossel 1/o-estilo-que-voce-admira_03.webp",
          "/img/portfolio/arte/Móveis/Carrossel 1/o-estilo-que-voce-admira_04.webp",
          "/img/portfolio/arte/Móveis/Carrossel 1/o-estilo-que-voce-admira_05.webp",
          "/img/portfolio/arte/Móveis/Carrossel 1/o-estilo-que-voce-admira_06.webp"
        ]
      },
      {
        "id": "mov-c2",
        "type": "Carrossel Detalhes Cômoda",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda4.webp",
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda5.webp"
        ]
      },
      {
        "id": "mov-c3",
        "type": "Carrossel Armário Cozinha",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 3/_Conheça os detalhes que fazem a diferença Armário Cozinha.webp",
          "/img/portfolio/arte/Móveis/Carrossel 3/_Conheça os detalhes que fazem a diferença Armário Cozinha2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 3/_Conheça os detalhes que fazem a diferença Armário Cozinha3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 3/_Conheça os detalhes que fazem a diferença Armário Cozinha4.webp",
          "/img/portfolio/arte/Móveis/Carrossel 3/_Conheça os detalhes que fazem a diferença Armário Cozinha5.webp",
          "/img/portfolio/arte/Móveis/Carrossel 3/_Conheça os detalhes que fazem a diferença Armário Cozinha6.webp"
        ]
      },
      {
        "id": "mov-c4",
        "type": "Carrossel Desejo e Solução",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 4/Desejo e solução.webp",
          "/img/portfolio/arte/Móveis/Carrossel 4/Desejo e solução2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 4/Desejo e solução3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 4/Desejo e solução4.webp",
          "/img/portfolio/arte/Móveis/Carrossel 4/Desejo e solução5.webp"
        ]
      },
      {
        "id": "mov-c5",
        "type": "Carrossel Elegância Poltrona",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona.webp",
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona4.webp"
        ]
      },
      {
        "id": "mov-c6",
        "type": "Carrossel Achadinhos da Ampla",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 6/Achadinhos da Ampla2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 6/Achadinhos da Ampla3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 6/Achadinhos da Ampla4.webp",
          "/img/portfolio/arte/Móveis/Carrossel 6/Achadinhos da Ampla5.webp",
          "/img/portfolio/arte/Móveis/Carrossel 6/Achadinhos da Ampla6.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-oticas",
    "niche": "Ótica",
    "client": "Ótica Tendências",
    "summary": "Estilo, saúde visual e tendências em armações de óculos de grau e solares.",
    "accent": "#EC4899",
    "surfaceTint": "#1B0D16",
    "pieces": [
      {
        "id": "otica-c1",
        "type": "Carrossel Nossos Favoritos",
        "images": [
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica2.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica3.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica4.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica5.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica6.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Nossos favs na ótica7.webp"
        ]
      },
      {
        "id": "otica-c2",
        "type": "Carrossel Red Novembro",
        "images": [
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro2.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro3.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro4.webp"
        ]
      },
      {
        "id": "otica-c3",
        "type": "Carrossel Um Look, Várias Personalidades",
        "images": [
          "/img/portfolio/arte/Óticas/Carrossel/UM LOOK, VÁRIAS PERSONALIDADES.webp",
          "/img/portfolio/arte/Óticas/Carrossel/UM LOOK, VÁRIAS PERSONALIDADES2.webp",
          "/img/portfolio/arte/Óticas/Carrossel/UM LOOK, VÁRIAS PERSONALIDADES3.webp",
          "/img/portfolio/arte/Óticas/Carrossel/UM LOOK, VÁRIAS PERSONALIDADES4.webp",
          "/img/portfolio/arte/Óticas/Carrossel/UM LOOK, VÁRIAS PERSONALIDADES5.webp",
          "/img/portfolio/arte/Óticas/Carrossel/UM LOOK, VÁRIAS PERSONALIDADES6.webp"
        ]
      },
      {
        "id": "otica-c4",
        "type": "Carrossel Hora de Trocar seus Óculos",
        "images": [
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_2.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_3.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_4.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_5.webp"
        ]
      },
      {
        "id": "otica-e1",
        "type": "Arte Chegada da Primavera",
        "image": "/img/portfolio/arte/Óticas/Estático/CHEGADA DA PRIMAVERA.webp"
      },
      {
        "id": "otica-e2",
        "type": "Arte Planos de Verão",
        "image": "/img/portfolio/arte/Óticas/Estático/Um óculos para cada plano de verão.webp"
      }
    ]
  },
  {
    "id": "nicho-nutrologia",
    "niche": "Nutrição",
    "client": "Clínica Dr. Nutrição Integrada",
    "summary": "Comunicação médica e nutricional baseada em evidências, estilo de vida e longevidade saudável.",
    "accent": "#10B981",
    "surfaceTint": "#0C1B14",
    "pieces": [
      {
        "id": "nutri-c1",
        "type": "Carrossel O Açúcar é o Vilão?",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_05.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_06.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 1/O-AÇÚCAR-É-O-VILÃO_07.webp"
        ]
      },
      {
        "id": "nutri-c2",
        "type": "Carrossel O Que Aconteceu com Yasmin Brunet?",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_05.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_06.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 2/O-QUE-ACONTECEU-COM-A-YASMIN-BRUNET_07.webp"
        ]
      },
      {
        "id": "nutri-c3",
        "type": "Carrossel Barriga que Apareceu do Nada",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_05.webp"
        ]
      },
      {
        "id": "nutri-c4",
        "type": "Carrossel Segredos da Tirzepatida",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_05.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_06.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_07.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 4/SEGREDOS-NADA-ÓBVIOS-DA-TIRZEPATIDA_08.webp"
        ]
      },
      {
        "id": "nutri-c5",
        "type": "Carrossel Top 10 Medicamentos",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_05.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_06.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_07.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_08.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_09.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_10.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_11.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 5/TOP-10-MEDICAMENTOS_12.webp"
        ]
      },
      {
        "id": "nutri-c6",
        "type": "Carrossel Menopausa é o Fim?",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 6/MENOPAUSA-É-O-FIM_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 6/MENOPAUSA-É-O-FIM_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 6/MENOPAUSA-É-O-FIM_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 6/MENOPAUSA-É-O-FIM_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 6/MENOPAUSA-É-O-FIM_05.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-hamburguer",
    "niche": "Hamburgueria",
    "client": "Deveras Burger",
    "summary": "Direção gastronômica marcante, apelo visual e conexão autêntica de marca para delivery e salão.",
    "accent": "#EF4444",
    "surfaceTint": "#1C0D0D",
    "pieces": [
      {
        "id": "burg-c1",
        "type": "Carrossel Diferente da Foto?",
        "images": [
          "/img/portfolio/arte/Hamburguer/Carrossel/E SE O HAMBÚRGUER CHEGAR DIFERENTE DA FOTO_.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/E SE O HAMBÚRGUER CHEGAR DIFERENTE DA FOTO_2.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/E SE O HAMBÚRGUER CHEGAR DIFERENTE DA FOTO_3.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/E SE O HAMBÚRGUER CHEGAR DIFERENTE DA FOTO_4.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/E SE O HAMBÚRGUER CHEGAR DIFERENTE DA FOTO_5.webp"
        ]
      },
      {
        "id": "burg-c2",
        "type": "Carrossel O Que Faz Ser Deveras",
        "images": [
          "/img/portfolio/arte/Hamburguer/Carrossel/O QUE FAZ UM HAMBÚRGUER SER DEVERAS.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/O QUE FAZ UM HAMBÚRGUER SER DEVERAS2.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/O QUE FAZ UM HAMBÚRGUER SER DEVERAS3.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/O QUE FAZ UM HAMBÚRGUER SER DEVERAS4.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/O QUE FAZ UM HAMBÚRGUER SER DEVERAS5.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/O QUE FAZ UM HAMBÚRGUER SER DEVERAS6.webp"
        ]
      },
      {
        "id": "burg-c3",
        "type": "Carrossel Gostoso Demais",
        "images": [
          "/img/portfolio/arte/Hamburguer/Carrossel/Se ser gostoso demais fosse crime.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Se ser gostoso demais fosse crime2.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Se ser gostoso demais fosse crime3.webp"
        ]
      },
      {
        "id": "burg-c4",
        "type": "Carrossel Tá Chovendo Lá Fora",
        "images": [
          "/img/portfolio/arte/Hamburguer/Carrossel/Tá chovendo lá fora.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Tá chovendo lá fora2.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Tá chovendo lá fora3.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Tá chovendo lá fora4.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Tá chovendo lá fora5.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-atacado-alimentacao",
    "niche": "Atacado de Alimentos",
    "client": "DuPuro Distribuidora",
    "summary": "Comunicação visual e peças promocionais de carnes nobres e produtos artesanais.",
    "accent": "#F59E0B",
    "surfaceTint": "#1B140B",
    "pieces": [
      {
        "id": "atacado-c1",
        "type": "Carrossel Conhece a DuPuro",
        "images": [
          "/img/portfolio/arte/Atacado - Alimentação/09---Conhece-a-dupuroporco_01.webp",
          "/img/portfolio/arte/Atacado - Alimentação/09---Conhece-a-dupuroporco_02.webp",
          "/img/portfolio/arte/Atacado - Alimentação/09---Conhece-a-dupuroporco_03.webp",
          "/img/portfolio/arte/Atacado - Alimentação/09---Conhece-a-dupuroporco_04.webp",
          "/img/portfolio/arte/Atacado - Alimentação/09---Conhece-a-dupuroporco_05.webp",
          "/img/portfolio/arte/Atacado - Alimentação/09---Conhece-a-dupuroporco_06.webp"
        ]
      },
      {
        "id": "atacado-c2",
        "type": "Carrossel Linha de Sabores",
        "images": [
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_01.webp",
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_02.webp",
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_03.webp",
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_04.webp",
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_05.webp",
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_06.webp",
          "/img/portfolio/arte/Atacado - Alimentação/10---Sabores-V2_07.webp"
        ]
      },
      {
        "id": "atacado-e1",
        "type": "Arte Localização",
        "image": "/img/portfolio/arte/Atacado - Alimentação/11---Localização.webp"
      },
      {
        "id": "atacado-e2",
        "type": "Arte Linguiça Artesanal",
        "image": "/img/portfolio/arte/Atacado - Alimentação/15---Linguiça-Artesanal-V2.webp"
      },
      {
        "id": "atacado-e3",
        "type": "Arte Cortes Artesanais",
        "image": "/img/portfolio/arte/Atacado - Alimentação/21---Artesanal (1).webp"
      },
      {
        "id": "atacado-e4",
        "type": "Arte Gatilho Promocional",
        "image": "/img/portfolio/arte/Atacado - Alimentação/23---GATILHO.webp"
      }
    ]
  },
  {
    "id": "nicho-consorcio",
    "niche": "Seguros e Consórcios",
    "client": "Planeje Consórcios",
    "summary": "Artes institucionais e comerciais para planejamento financeiro, aquisição de bens e investimentos.",
    "accent": "#2563EB",
    "surfaceTint": "#0D141F",
    "pieces": [
      {
        "id": "cons-c1",
        "type": "Carrossel Planejamento Criativo A",
        "images": [
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_01.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_02.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_03.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_04.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_05.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_06.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_07.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_08.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_09.webp"
        ]
      },
      {
        "id": "cons-c2",
        "type": "Carrossel Planejamento Criativo B",
        "images": [
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_01.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_02.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_03.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_04.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_05.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_06.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_07.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_08.webp"
        ]
      },
      {
        "id": "cons-c3",
        "type": "Carrossel Feed A",
        "images": [
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 1.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 2.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 3.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 4.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 5.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 6.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 7.webp"
        ]
      },
      {
        "id": "cons-c4",
        "type": "Carrossel Feed B",
        "images": [
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 1(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 2(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 3(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 4(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 5(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 6(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 7(1).webp"
        ]
      },
      {
        "id": "cons-r1",
        "type": "Capa de Reels 1",
        "image": "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 1.webp"
      },
      {
        "id": "cons-r2",
        "type": "Capa de Reels 2",
        "image": "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 2.webp"
      },
      {
        "id": "cons-r3",
        "type": "Capa de Reels 3",
        "image": "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 3.webp"
      },
      {
        "id": "cons-r4",
        "type": "Capa de Reels 4",
        "image": "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 4.webp"
      },
      {
        "id": "cons-e1",
        "type": "Arte Feed Estratégico",
        "image": "/img/portfolio/arte/Consórcio/Estático/FEED.webp"
      }
    ]
  },
  {
    "id": "nicho-corretora-imobiliaria",
    "niche": "Corretora de Imóveis",
    "client": "Corretora Prime Imóveis",
    "summary": "Apresentações e carrosséis com arquitetura residencial de alto padrão em Vitória.",
    "accent": "#059669",
    "surfaceTint": "#0C1914",
    "pieces": [
      {
        "id": "corretora-c1",
        "type": "Carrossel Ap. Mata da Praia",
        "images": [
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel - Ap. Mata da Praia/i1.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel - Ap. Mata da Praia/i2.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel - Ap. Mata da Praia/i3.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel - Ap. Mata da Praia/i4.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel - Ap. Mata da Praia/i5.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel - Ap. Mata da Praia/i6.webp"
        ]
      },
      {
        "id": "corretora-c2",
        "type": "Carrossel Lançamentos Prime",
        "images": [
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a1.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a2.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a3.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a4.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a5.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a6.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/a7.webp"
        ]
      },
      {
        "id": "corretora-c3",
        "type": "Carrossel Imóveis de Luxo",
        "images": [
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b1.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b2.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b3.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b4.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b5.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b6.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b7.webp"
        ]
      },
      {
        "id": "corretora-c4",
        "type": "Carrossel Oportunidades Selecionadas",
        "images": [
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c1.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c2.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c3.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c4.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c5.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c6.webp",
          "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c7.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-ecommerce",
    "niche": "E-commerce",
    "client": "Hábito Vida Suplementos",
    "summary": "Comunicação visual para conversão digital, criativos de performance e banners para e-commerce.",
    "accent": "#6366F1",
    "surfaceTint": "#111122",
    "pieces": [
      {
        "id": "ecom-c1",
        "type": "Carrossel Cuidar de Você",
        "images": [
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_01.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_02.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_03.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_04.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_05.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_06.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_07.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_08.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_09.webp"
        ]
      },
      {
        "id": "ecom-a1",
        "type": "Anúncio Feed Performance",
        "image": "/img/portfolio/arte/E-commerce/Artes para anúncios/Anúncio 1/Campanha 08_08 - Anúncio FEED.webp"
      },
      {
        "id": "ecom-a2",
        "type": "Anúncio Stories Performance",
        "image": "/img/portfolio/arte/E-commerce/Artes para anúncios/Anúncio 1/Campanha 08_08 - Anúncio STORY.webp"
      },
      {
        "id": "ecom-b1",
        "type": "Banner Site Desktop",
        "image": "/img/portfolio/arte/E-commerce/Banners Site/DESKTOP.webp"
      },
      {
        "id": "ecom-b2",
        "type": "Banner Site Mobile",
        "image": "/img/portfolio/arte/E-commerce/Banners Site/MOBILE.webp"
      },
      {
        "id": "ecom-b3",
        "type": "Banner Site Promocional",
        "image": "/img/portfolio/arte/E-commerce/Banners Site/BANNER.webp"
      }
    ]
  },
  {
    "id": "nicho-infusao",
    "niche": "Clínica Médica",
    "client": "SUI Centro de Infusão",
    "summary": "Comunicação visual humanizada e acolhedora para clínica médica e centro de infusão de medicamentos.",
    "accent": "#06B6D4",
    "surfaceTint": "#0C181B",
    "pieces": [
      {
        "id": "infusao-c1",
        "type": "Carrossel O Que a SUI Oferece",
        "images": [
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_2.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_3.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_4.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_5.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_6.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_7.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O QUE A SUI OFERECE_8.webp"
        ]
      },
      {
        "id": "infusao-c2",
        "type": "Carrossel Cuidado Personalizado",
        "images": [
          "/img/portfolio/arte/Infusão/Carrossel/O cuidado personalizado começa com uma pergunta_ o que você precisa_.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O cuidado personalizado começa com uma pergunta_ o que você precisa_2.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O cuidado personalizado começa com uma pergunta_ o que você precisa_3.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O cuidado personalizado começa com uma pergunta_ o que você precisa_4.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O cuidado personalizado começa com uma pergunta_ o que você precisa_5.webp",
          "/img/portfolio/arte/Infusão/Carrossel/O cuidado personalizado começa com uma pergunta_ o que você precisa_6.webp"
        ]
      },
      {
        "id": "infusao-e1",
        "type": "Arte Porta de Entrada",
        "image": "/img/portfolio/arte/Infusão/Estático/PORTA DE ENTRADA.webp"
      },
      {
        "id": "infusao-e2",
        "type": "Arte Posicionamento Clínico",
        "image": "/img/portfolio/arte/Infusão/Estático/POSICIONAMENTO.webp"
      }
    ]
  },
  {
    "id": "nicho-seguranca",
    "niche": "Segurança Eletrônica",
    "client": "Fortress Soluções em Segurança",
    "summary": "Proteção patrimonial, tecnologia de monitoramento 24h e inteligência em segurança corporativa.",
    "accent": "#3B82F6",
    "surfaceTint": "#0E1524",
    "pieces": [
      {
        "id": "seg-c1",
        "type": "Carrossel Monitoramento 24h",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - D.webp"
        ]
      },
      {
        "id": "seg-c2",
        "type": "Carrossel Proteção Inteligente",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 2/16-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 2/16-11 - B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 2/16-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 2/16-11 - D.webp",
          "/img/portfolio/arte/Segurança/Carrossel 2/16-11 - E.webp"
        ]
      },
      {
        "id": "seg-c3",
        "type": "Carrossel Alarme e Resposta",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - D.webp"
        ]
      },
      {
        "id": "seg-c4",
        "type": "Carrossel Segurança Integrada",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 -B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 -D.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11- E.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11- F.webp"
        ]
      },
      {
        "id": "seg-c5",
        "type": "Carrossel Controle de Acesso",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 -B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 -D.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-tecnologia",
    "niche": "Tecnologia",
    "client": "Nexus Tecnologia",
    "summary": "Infraestrutura em nuvem, cibersegurança e inovação digital corporativa.",
    "accent": "#6366F1",
    "surfaceTint": "#111122",
    "pieces": [
      {
        "id": "tec-c1",
        "type": "Carrossel Inovação Digital",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 1/01-11 A-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 1/01-11 B-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 1/01-11 C-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 1/01-11 D-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 1/01-11 E-100.webp"
        ]
      },
      {
        "id": "tec-c2",
        "type": "Carrossel Conectividade Corporativa",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11---A-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - B-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - C-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - D-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - E-100.webp"
        ]
      },
      {
        "id": "tec-c3",
        "type": "Carrossel Proteção e Dados",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 3/15-11 - A-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 3/15-11 - B-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 3/15 -11 - C-100.webp"
        ]
      },
      {
        "id": "tec-c4",
        "type": "Carrossel Nuvem e Eficiência",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 4/23-11 - A-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 4/23-11 - B-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 4/23 -11 - C-100.webp"
        ]
      },
      {
        "id": "tec-c5",
        "type": "Carrossel Soluções Ágeis",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 1 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 2 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 3 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 4 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 5 (1) (1).webp"
        ]
      },
      {
        "id": "tec-c6",
        "type": "Carrossel Transformação Contínua",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 6/Slide 1 (3).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 6/Slide 2 (3).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 6/Slide 3 (3).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 6/Slide 4 (2).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 6/Slide 5 (2).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 6/Slide 6 (1).webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-odontologia",
    "niche": "Odontologia",
    "client": "Studio Oral Odontologia",
    "summary": "Estética dental, reabilitação oral e clareamento com abordagem visual acolhedora e refinada.",
    "accent": "#14B8A6",
    "surfaceTint": "#0C1A17",
    "pieces": [
      {
        "id": "odonto-c1",
        "type": "Carrossel Sorrisos & Estética",
        "images": [
          "/img/portfolio/arte/Odontologia/Carrossel/m1.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m2.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m3.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m4.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m5.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m6.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m7.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m8.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m9.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m10.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m11.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m12.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m13.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m14.webp",
          "/img/portfolio/arte/Odontologia/Carrossel/m15.webp"
        ]
      },
      {
        "id": "odonto-e1",
        "type": "Arte Clareamento Dental",
        "image": "/img/portfolio/arte/Odontologia/Estático/m16.webp"
      },
      {
        "id": "odonto-e2",
        "type": "Arte Alinhadores Invisíveis",
        "image": "/img/portfolio/arte/Odontologia/Estático/m17.webp"
      },
      {
        "id": "odonto-e3",
        "type": "Arte Cuidados e Prevenção",
        "image": "/img/portfolio/arte/Odontologia/Estático/m18.webp"
      },
      {
        "id": "odonto-e4",
        "type": "Arte Harmonização & Sorriso",
        "image": "/img/portfolio/arte/Odontologia/Estático/m19.webp"
      }
    ]
  },
  {
    "id": "nicho-imobiliaria",
    "niche": "Imobiliária",
    "client": "Vanguard Empreendimentos",
    "summary": "Lançamentos imobiliários, guias urbanos de bairros nobres e oportunidades de investimento.",
    "accent": "#84CC16",
    "surfaceTint": "#14180E",
    "pieces": [
      {
        "id": "imob-bairros",
        "type": "Carrossel Bairros de Vitória",
        "images": [
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_01.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_02.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_03.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_04.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_05.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_06.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_07.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/CARROSSEL-Bairros-de-Vitoria_08.webp"
        ]
      },
      {
        "id": "imob-prime",
        "type": "Carrossel Imóveis Prime",
        "images": [
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 1(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 2(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 3(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 4(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 5(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 6(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7(1).webp"
        ]
      },
      {
        "id": "imob-oportunidades",
        "type": "Carrossel Oportunidades Selecionadas",
        "images": [
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 1.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 2.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 3.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 4.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 5.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 6.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 8.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 9.webp"
        ]
      },
      {
        "id": "imob-arquitetura",
        "type": "Carrossel Arquitetura & Design",
        "images": [
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a01.webp",
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a02.webp",
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a03.webp",
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a04.webp",
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a05.webp",
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a06.webp",
          "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a07.webp"
        ]
      }
    ]
  }
] as const;

export const BRAND_IDENTITY_PROJECTS: readonly BrandIdentityProject[] = [
  {
    id: "id-bubu",
    client: "BUBU",
    segment: "Infantil & Eventos",
    summary:
      "Identidade visual lúdica, alegre e acolhedora, combinando formas orgânicas, paleta vibrante e aplicações completas para papelaria, embalagens e marca.",
    palette: ["#F19300", "#457DC5", "#E66C77", "#3C6D4D"],
    deliverables: ["Branding", "Identidade Visual", "Embalagens", "Papelaria"],
    applications: [
      {
        id: "bubu-mark",
        label: "Apresentação da Marca",
        caption: "Conceito central, variações e símbolo da marca BuBuFest.",
        image: "/img/portfolio/identidade-visual/bubu/page-1.webp",
        variant: "mark",
      },
      {
        id: "bubu-palette",
        label: "Paleta de Cores",
        caption: "Sistema cromático oficial em HEX, CMYK e RGB.",
        image: "/img/portfolio/identidade-visual/bubu/page-2.webp",
        variant: "social",
      },
      {
        id: "bubu-packaging",
        label: "Embalagens & Sacolas",
        caption: "Sacolas personalizadas com padronagem proprietária da marca.",
        image: "/img/portfolio/identidade-visual/bubu/page-3.webp",
        variant: "packaging",
      },
      {
        id: "bubu-stationery",
        label: "Papelaria & Cartões",
        caption: "Cartões de visita e composições gráficas de suporte.",
        image: "/img/portfolio/identidade-visual/bubu/page-4.webp",
        variant: "stationery",
      },
      {
        id: "bubu-tags",
        label: "Tags & Brindes",
        caption: "Tags de agradecimento e materiais de acabamento.",
        image: "/img/portfolio/identidade-visual/bubu/page-5.webp",
        variant: "signage",
      },
    ],
  },
  {
    id: "id-matte-club",
    client: "Matte Club",
    segment: "Bebidas & Lifestyle",
    summary:
      "Apresentação completa de marca e posicionamento de erva-mate premium, conectando identidade visual botânica, embalagens, ponto de venda e lifestyle.",
    palette: ["#485A3D", "#929F6B", "#EAE2CC", "#873E15"],
    deliverables: ["Naming", "Identidade Visual", "Embalagens", "Direção Criativa"],
    applications: [
      {
        id: "matte-mark",
        label: "Marca Principal",
        caption: "Assinatura tipográfica oficial Matte Club sobre textura botânica.",
        image: "/img/portfolio/identidade-visual/mate club/page-0009.webp",
        variant: "mark",
      },
      {
        id: "matte-palette",
        label: "Paleta de Cores Oficial",
        caption: "Sistema cromático natural: verde-musgo, oliva, areia e terracota.",
        image: "/img/portfolio/identidade-visual/mate club/page-0006.webp",
        variant: "social",
      },
      {
        id: "matte-cans",
        label: "Embalagens — Latas 500ml",
        caption: "Linha de latas Erva Mate Premium com ilustração botânica.",
        image: "/img/portfolio/identidade-visual/mate club/page-0019.webp",
        variant: "packaging",
      },
      {
        id: "matte-lifestyle",
        label: "Lifestyle & Garrafas",
        caption: "Direção de arte editorial e aplicação em garrafas de vidro.",
        image: "/img/portfolio/identidade-visual/mate club/page-0011.webp",
        variant: "social",
      },
      {
        id: "matte-pdv",
        label: "Ponto de Venda",
        caption: "Ambientação de carrinho personalizado e cardápio de praia.",
        image: "/img/portfolio/identidade-visual/mate club/page-0010.webp",
        variant: "signage",
      },
      {
        id: "matte-label",
        label: "Variações de Rótulo",
        caption: "Aplicações em creme e verde-musgo da identidade de embalagem.",
        image: "/img/portfolio/identidade-visual/mate club/page-0017.webp",
        variant: "packaging",
      },
      {
        id: "matte-merch",
        label: "Garrafa Térmica & Universo Natural",
        caption: "Merchandising da marca e atmosfera sensorial da erva-mate.",
        image: "/img/portfolio/identidade-visual/mate club/page-0024.webp",
        variant: "stationery",
      },
      {
        id: "matte-technical",
        label: "Desenho Técnico da Lata",
        caption: "Estrutura gráfica frente e verso do rótulo Matte Club.",
        image: "/img/portfolio/identidade-visual/mate club/page-0014.webp",
        variant: "stationery",
      },
    ],
  },
];

export const FEEDS_CONTENT = {
  title: "Feeds de clientes",
  subtitle: "Clique e confira alguns perfis que estruturamos e reposicionamos.",
  swipeHint: "Deslize ou use as setas para navegar",
} as const;

export const CLIENT_FEEDS: readonly ClientFeedItem[] = [
  {
    "id": "feed-28",
    "client": "",
    "segment": "",
    "handle": "@feed.28",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/28.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-2",
    "client": "",
    "segment": "",
    "handle": "@feed.2",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/2.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-14",
    "client": "",
    "segment": "",
    "handle": "@feed.14",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/14.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-6",
    "client": "",
    "segment": "",
    "handle": "@feed.6",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/6.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-1",
    "client": "",
    "segment": "",
    "handle": "@feed.1",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/1.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-3",
    "client": "",
    "segment": "",
    "handle": "@feed.3",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/3.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-4",
    "client": "",
    "segment": "",
    "handle": "@feed.4",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/4.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-5",
    "client": "",
    "segment": "",
    "handle": "@feed.5",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/5.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-7",
    "client": "",
    "segment": "",
    "handle": "@feed.7",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/7.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-8",
    "client": "",
    "segment": "",
    "handle": "@feed.8",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/8.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-9",
    "client": "",
    "segment": "",
    "handle": "@feed.9",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/9.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-10",
    "client": "",
    "segment": "",
    "handle": "@feed.10",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/10.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-11",
    "client": "",
    "segment": "",
    "handle": "@feed.11",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/11.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-12",
    "client": "",
    "segment": "",
    "handle": "@feed.12",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/12.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-13",
    "client": "",
    "segment": "",
    "handle": "@feed.13",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/13.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-15",
    "client": "",
    "segment": "",
    "handle": "@feed.15",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/15.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-16",
    "client": "",
    "segment": "",
    "handle": "@feed.16",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/16.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-17",
    "client": "",
    "segment": "",
    "handle": "@feed.17",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/17.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-18",
    "client": "",
    "segment": "",
    "handle": "@feed.18",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/18.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-19",
    "client": "",
    "segment": "",
    "handle": "@feed.19",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/19.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-20",
    "client": "",
    "segment": "",
    "handle": "@feed.20",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/20.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-21",
    "client": "",
    "segment": "",
    "handle": "@feed.21",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/21.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-22",
    "client": "",
    "segment": "",
    "handle": "@feed.22",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/22.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-23",
    "client": "",
    "segment": "",
    "handle": "@feed.23",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/23.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-24",
    "client": "",
    "segment": "",
    "handle": "@feed.24",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/24.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-25",
    "client": "",
    "segment": "",
    "handle": "@feed.25",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/25.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-26",
    "client": "",
    "segment": "",
    "handle": "@feed.26",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/26.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-27",
    "client": "",
    "segment": "",
    "handle": "@feed.27",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/27.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-29",
    "client": "",
    "segment": "",
    "handle": "@feed.29",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/29.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-30",
    "client": "",
    "segment": "",
    "handle": "@feed.30",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/30.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  },
  {
    "id": "feed-31",
    "client": "",
    "segment": "",
    "handle": "@feed.31",
    "bio": "",
    "postsCount": "100+",
    "followersCount": "10k+",
    "screenshot": "/img/feeds/31.webp",
    "accent": "#6C2BFF",
    "secondaryAccent": "#C526FF",
    "highlights": []
  }
] as const;
