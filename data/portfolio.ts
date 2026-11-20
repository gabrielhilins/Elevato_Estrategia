export type PortfolioCategory = "artes" | "identidade-visual";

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
  title: "PORTFÓLIO",
  subtitle:
    "Peças criadas com direção criativa estratégica e projetos completos de identidade visual pensados para posicionar marcas.",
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
  ],
} as const;

export const PORTFOLIO_NICHES: readonly PortfolioNicheCluster[] = [
  {
    "id": "nicho-oticas",
    "niche": "Moda & Acessórios",
    "client": "Ótica Tendências",
    "summary": "Composições visuais sofisticadas para armações e lançamentos.",
    "accent": "#F59E0B",
    "surfaceTint": "#1C150D",
    "pieces": [
      {
        "id": "otic-c1",
        "type": "Carrossel 1",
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
        "id": "otic-c2",
        "type": "Carrossel 2",
        "images": [
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro2.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro3.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Os favoritos do Red Novembro4.webp"
        ]
      },
      {
        "id": "otic-c3",
        "type": "Carrossel 3",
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
        "id": "otic-c4",
        "type": "Carrossel 4",
        "images": [
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_2.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_3.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_4.webp",
          "/img/portfolio/arte/Óticas/Carrossel/Você sabe quando é hora de trocar seus óculos_5.webp"
        ]
      },
      {
        "id": "otic-est",
        "type": "Estáticos",
        "images": [
          "/img/portfolio/arte/Óticas/Estático/CHEGADA DA PRIMAVERA.webp",
          "/img/portfolio/arte/Óticas/Estático/Um óculos para cada plano de verão.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-nutrologia",
    "niche": "Saúde & Nutrologia",
    "client": "Clínica Dr. Nutrição Integrada",
    "summary": "Comunicação clínica com autoridade médica e visual clean.",
    "accent": "#059669",
    "surfaceTint": "#0D1A14",
    "pieces": [
      {
        "id": "nut-c1",
        "type": "Carrossel 1",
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
        "id": "nut-c2",
        "type": "Carrossel 2",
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
        "id": "nut-c3",
        "type": "Carrossel 3",
        "images": [
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_01.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_02.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_03.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_04.webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_05(1).webp",
          "/img/portfolio/arte/Nutrologia/Carrossel 3/PARA-A-BARRIGA-QUE-APARECEU-DO-NADA_05.webp"
        ]
      },
      {
        "id": "nut-c4",
        "type": "Carrossel 4",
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
        "id": "nut-c5",
        "type": "Carrossel 5",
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
        "id": "nut-c6",
        "type": "Carrossel 6",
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
    "id": "nicho-moveis",
    "niche": "Arquitetura & Móveis",
    "client": "Ampla Planejados",
    "summary": "Linha editorial para marcenaria fina e arquitetura de interiores.",
    "accent": "#D97706",
    "surfaceTint": "#1A140C",
    "pieces": [
      {
        "id": "mov-c1",
        "type": "Carrossel 1",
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
        "type": "Carrossel 2",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda4.webp",
          "/img/portfolio/arte/Móveis/Carrossel 2/Conheça os detalhes que fazem a diferença_ Comôda5.webp"
        ]
      },
      {
        "id": "mov-c3",
        "type": "Carrossel 3",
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
        "type": "Carrossel 4",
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
        "type": "Carrossel 5",
        "images": [
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona.webp",
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona2.webp",
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona3.webp",
          "/img/portfolio/arte/Móveis/Carrossel 5/Elegância em cada detalhe_ Poltrona4.webp"
        ]
      },
      {
        "id": "mov-c6",
        "type": "Carrossel 6",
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
    "id": "nicho-hamburguer",
    "niche": "Gastronomia & Fast-Casual",
    "client": "Deveras Burger",
    "summary": "Direção de arte de alto apetite visual e campanhas de delivery.",
    "accent": "#EA580C",
    "surfaceTint": "#1C110C",
    "pieces": [
      {
        "id": "burg-c1",
        "type": "Carrossel 1",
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
        "type": "Carrossel 2",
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
        "type": "Carrossel 3",
        "images": [
          "/img/portfolio/arte/Hamburguer/Carrossel/Se ser gostoso demais fosse crime.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Se ser gostoso demais fosse crime2.webp",
          "/img/portfolio/arte/Hamburguer/Carrossel/Se ser gostoso demais fosse crime3.webp"
        ]
      },
      {
        "id": "burg-c4",
        "type": "Carrossel 4",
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
    "niche": "Alimentação & Atacado",
    "client": "DuPuro Distribuidora",
    "summary": "Direção de arte para atacado de carnes e cortes selecionados.",
    "accent": "#E11D48",
    "surfaceTint": "#1C1014",
    "pieces": [
      {
        "id": "atac-c1",
        "type": "Carrossel 1",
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
        "id": "atac-c2",
        "type": "Carrossel 2",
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
        "id": "atac-est",
        "type": "Estáticos",
        "images": [
          "/img/portfolio/arte/Atacado - Alimentação/15---Linguiça-Artesanal-V2.webp",
          "/img/portfolio/arte/Atacado - Alimentação/11---Localização.webp",
          "/img/portfolio/arte/Atacado - Alimentação/21---Artesanal (1).webp",
          "/img/portfolio/arte/Atacado - Alimentação/23---GATILHO.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-consorcio",
    "niche": "Finanças & Consórcios",
    "client": "Planeje Consórcios",
    "summary": "Artes institucionais e comerciais para planejamento financeiro.",
    "accent": "#2563EB",
    "surfaceTint": "#0D141F",
    "pieces": [
      {
        "id": "cons-c1",
        "type": "Carrossel 1",
        "images": [
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_01.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_01.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_02.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_02.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_03.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_03.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_04.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_04.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_05.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_05.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_06.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_06.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_07.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_07.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_08.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Critiavo-10.04_08.webp",
          "/img/portfolio/arte/Consórcio/Carrossel/Criativo-10.04_09.webp"
        ]
      },
      {
        "id": "cons-c2",
        "type": "Carrossel Feed",
        "images": [
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 1(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 1.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 2(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 2.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 3(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 3.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 4(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 4.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 5(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 5.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 6(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 6.webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 7(1).webp",
          "/img/portfolio/arte/Consórcio/Carrosséis Feed/Slide 7.webp"
        ]
      },
      {
        "id": "cons-reels",
        "type": "Capas Reels",
        "images": [
          "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 1.webp",
          "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 2.webp",
          "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 3.webp",
          "/img/portfolio/arte/Consórcio/Capas de Reels/Frame 4.webp"
        ]
      },
      {
        "id": "cons-est",
        "type": "Estático",
        "images": [
          "/img/portfolio/arte/Consórcio/Estático/FEED.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-corretora-imobiliaria",
    "niche": "Mercado Imobiliário",
    "client": "Corretora Prime Imóveis",
    "summary": "Apresentação de imóveis de alto padrão e empreendimentos.",
    "accent": "#0284C7",
    "surfaceTint": "#0C161D",
    "pieces": [
      {
        "id": "corr-praia",
        "type": "Carrossel Praia",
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
        "id": "corr-c1",
        "type": "Carrossel 1",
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
        "id": "corr-c2",
        "type": "Carrossel 2",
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
        "id": "corr-c3",
        "type": "Carrossel 3",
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
    "niche": "Varejo & E-commerce",
    "client": "Hábito Vida Suplementos",
    "summary": "Criativos para tráfego pago, banners e campanhas de conversão.",
    "accent": "#10B981",
    "surfaceTint": "#0D1A16",
    "pieces": [
      {
        "id": "ecom-c1",
        "type": "Carrossel",
        "images": [
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_01.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_02.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_03.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_04.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_05.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_06.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_07.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_08.webp",
          "/img/portfolio/arte/E-commerce/Carrossel/08-vezes-que-você-escolheu-cuidar-de-você_09.webp"
        ]
      },
      {
        "id": "ecom-banners",
        "type": "Banners Site",
        "images": [
          "/img/portfolio/arte/E-commerce/Banners Site/BANNER.webp",
          "/img/portfolio/arte/E-commerce/Banners Site/DESKTOP.webp",
          "/img/portfolio/arte/E-commerce/Banners Site/MOBILE.webp"
        ]
      },
      {
        "id": "ecom-ads",
        "type": "Anúncios",
        "images": [
          "/img/portfolio/arte/E-commerce/Artes para anúncios/Anúncio 1/Campanha 08_08 - Anúncio FEED.webp",
          "/img/portfolio/arte/E-commerce/Artes para anúncios/Anúncio 1/Campanha 08_08 - Anúncio STORY.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-infusao",
    "niche": "Medicina Especializada",
    "client": "SUI Centro de Infusão",
    "summary": "Design institucional para terapia biológica e tratamentos.",
    "accent": "#06B6D4",
    "surfaceTint": "#0C171A",
    "pieces": [
      {
        "id": "inf-c1",
        "type": "Carrossel 1",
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
        "id": "inf-c2",
        "type": "Carrossel 2",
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
        "id": "inf-est",
        "type": "Estáticos",
        "images": [
          "/img/portfolio/arte/Infusão/Estático/PORTA DE ENTRADA.webp",
          "/img/portfolio/arte/Infusão/Estático/POSICIONAMENTO.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-seguranca",
    "niche": "Segurança Eletrônica",
    "client": "Fortress Soluções em Segurança",
    "summary": "Comunicação de proteção patrimonial e monitoramento inteligente.",
    "accent": "#EF4444",
    "surfaceTint": "#1C0F0F",
    "pieces": [
      {
        "id": "seg-c1",
        "type": "Carrossel 1",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 1/09-11 - D.webp"
        ]
      },
      {
        "id": "seg-c2",
        "type": "Carrossel 2",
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
        "type": "Carrossel 3",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 3/03-11 - D.webp"
        ]
      },
      {
        "id": "seg-c4",
        "type": "Carrossel 4",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 -B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11 -D.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11- E.webp",
          "/img/portfolio/arte/Segurança/Carrossel 4/24-11- F.webp"
        ]
      },
      {
        "id": "seg-c5",
        "type": "Carrossel 5",
        "images": [
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 - A.webp",
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 - C.webp",
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 -B.webp",
          "/img/portfolio/arte/Segurança/Carrossel 5/26-11 -D.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-tecnologia",
    "niche": "Tecnologia & Inovação",
    "client": "Nexus Tecnologia",
    "summary": "Comunicação corporativa para soluções digitais e cloud.",
    "accent": "#6366F1",
    "surfaceTint": "#10111D",
    "pieces": [
      {
        "id": "tec-c1",
        "type": "Carrossel 1",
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
        "type": "Carrossel 2",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - B-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - C-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - D-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11 - E-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 2/04-11---A-100.webp"
        ]
      },
      {
        "id": "tec-c3",
        "type": "Carrossel 3",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 3/15 -11 - C-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 3/15-11 - A-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 3/15-11 - B-100.webp"
        ]
      },
      {
        "id": "tec-c4",
        "type": "Carrossel 4",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 4/23 -11 - C-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 4/23-11 - A-100.webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 4/23-11 - B-100.webp"
        ]
      },
      {
        "id": "tec-c5",
        "type": "Carrossel 5",
        "images": [
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 1 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 2 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 3 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 4 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 5 (1) (1).webp",
          "/img/portfolio/arte/Tecnologia/Carrossel 5/Slide 6 (1).webp"
        ]
      },
      {
        "id": "tec-c6",
        "type": "Carrossel 6",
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
    "id": "nicho-transportadora",
    "niche": "Logística & Transporte",
    "client": "Rota Express Logística",
    "summary": "Campanhas de frota, pontualidade e segurança em transporte.",
    "accent": "#F97316",
    "surfaceTint": "#1C120C",
    "pieces": [
      {
        "id": "trans-c1",
        "type": "Carrossel 1",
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
        "type": "Carrossel 2",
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
        "type": "Carrossel 3",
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
        "type": "Carrossel 4",
        "images": [
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 A.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 B.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 C.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 D.webp",
          "/img/portfolio/arte/Transportadora/Carrossel 4/05-11 E.webp"
        ]
      },
      {
        "id": "trans-c5",
        "type": "Carrossel 5",
        "images": [
          "/img/portfolio/arte/Transportadora/Carrossel 5/18-11 A (1).webp",
          "/img/portfolio/arte/Transportadora/Carrossel 5/18-11 B (1).webp",
          "/img/portfolio/arte/Transportadora/Carrossel 5/18-11 C (1).webp",
          "/img/portfolio/arte/Transportadora/Carrossel 5/18-11 D (1).webp",
          "/img/portfolio/arte/Transportadora/Carrossel 5/18-11 E (1).webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-treinamento-canino",
    "niche": "Pet Care & Comportamento",
    "client": "Nikko's Way Dog Training (USA)",
    "summary": "Design editorial em inglês para adestramento e comportamento.",
    "accent": "#14B8A6",
    "surfaceTint": "#0C1816",
    "pieces": [
      {
        "id": "usa-c1",
        "type": "Carrossel 1",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 1/[CARROSSEL]-The-myths-of-dog-training-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 1/[CARROSSEL]-The-myths-of-dog-training-Nikko_s-Way_02.webp"
        ]
      },
      {
        "id": "usa-c2",
        "type": "Carrossel 2",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_02.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_03.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_04.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 2/[CARROSSEL]-The-3-best-dogs-for-protection-Nikko_s-Way_05.webp"
        ]
      },
      {
        "id": "usa-c3",
        "type": "Carrossel 3",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_01.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_02.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_03.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_04.webp",
          "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 3/[CARROSSEL]-Signs-that-your-dog-is-scared-Nikko_s-Way_05.webp"
        ]
      },
      {
        "id": "usa-c4",
        "type": "Carrossel 4",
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
        "id": "usa-c5",
        "type": "Carrossel 5",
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
        "id": "usa-e6",
        "type": "Estático 1",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Estático 6/[ARTE]-Do-you-know-why-your-dog-needs-a-walk-Nikko_s-Way.webp"
        ]
      },
      {
        "id": "usa-e7",
        "type": "Estático 2",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Estático 7/[ARTE]-Why-train-Nikko_s-Way.webp"
        ]
      },
      {
        "id": "usa-e8",
        "type": "Estático 3",
        "images": [
          "/img/portfolio/arte/USA - Treinamento Canino/Estático 8/[ARTE]-Let-your-dog-sniff-Nikko_s-Way.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-odontologia",
    "niche": "Estética Dental",
    "client": "Studio Oral Odontologia",
    "summary": "Design premium focado em facetas e reabilitação oral.",
    "accent": "#0EA5E9",
    "surfaceTint": "#0C161C",
    "pieces": [
      {
        "id": "odo-c1",
        "type": "Carrossel",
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
        "id": "odo-est",
        "type": "Estáticos",
        "images": [
          "/img/portfolio/arte/Odontologia/Estático/m16.webp",
          "/img/portfolio/arte/Odontologia/Estático/m17.webp",
          "/img/portfolio/arte/Odontologia/Estático/m18.webp",
          "/img/portfolio/arte/Odontologia/Estático/m19.webp"
        ]
      }
    ]
  },
  {
    "id": "nicho-imobiliaria",
    "niche": "Imóveis & Urbanismo",
    "client": "Vanguard Empreendimentos",
    "summary": "Lançamentos imobiliários e guias urbanos de bairros nobres.",
    "accent": "#84CC16",
    "surfaceTint": "#14180E",
    "pieces": [
      {
        "id": "imob-bairros",
        "type": "Carrossel Bairros",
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
        "id": "imob-destaque",
        "type": "Carrossel Destaque",
        "images": [
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 1(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 1.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 1.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 2(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 2.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 2.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 3(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 3.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 3.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 4(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 4.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 4.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 5(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 5.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 5.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 6(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 6.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 6.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7(1).webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 8.webp",
          "/img/portfolio/arte/Imobiliária/Carrossel/Slide 9.webp"
        ]
      },
      {
        "id": "imob-c1",
        "type": "Carrossel 1",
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
  },
  {
    "id": "nicho-inteligencia-grafica",
    "niche": "B2B & Comunicação Gráfica",
    "client": "Integra Inteligência Gráfica",
    "summary": "Branding e apresentação de soluções de impressão e grandes formatos.",
    "accent": "#8B5CF6",
    "surfaceTint": "#140F1D",
    "pieces": [
      {
        "id": "int-c1",
        "type": "Carrossel",
        "images": [
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Não-é-apenas-impressão.webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_01 (2) (1).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_01 (3).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_01 (5).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_02 (2) (1).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_02 (3).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_02 (5).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_03 (2) (1).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_03 (3).webp",
          "/img/portfolio/arte/Inteligência Gráfica/Carrossel/Sem-Título-1_03.jpg.webp"
        ]
      },
      {
        "id": "int-est",
        "type": "Estáticos",
        "images": [
          "/img/portfolio/arte/Inteligência Gráfica/Estático/Não-é-apenas-impressão.webp",
          "/img/portfolio/arte/Inteligência Gráfica/Estático/Change_logo_to_green_question_2K_20261015093107.webp"
        ]
      }
    ]
  }
] as const;

export const BRAND_IDENTITY_PROJECTS: readonly BrandIdentityProject[] = [
  {
    id: "id-bubu",
    client: "BUBU",
    segment: "Infantil & Moda",
    summary:
      "Identidade visual lúdica, alegre e acolhedora, combinando formas orgânicas, paleta vibrante e aplicações completas para linha de produtos e marca.",
    palette: ["#F29100", "#477DC7", "#EB6C76", "#396E46"],
    deliverables: ["Branding", "Identidade Visual", "Apresentação", "Aplicações"],
    applications: [
      {
        id: "bubu-mark",
        label: "Apresentação da Marca",
        caption: "Conceito central e símbolo da marca BUBU.",
        image: "/img/portfolio/identidade-visual/bubu/page-1.webp",
        variant: "mark",
      },
      {
        id: "bubu-elements",
        label: "Sistema Visual",
        caption: "Linguagem gráfica, paleta de cores e tipografia de suporte.",
        image: "/img/portfolio/identidade-visual/bubu/page-2.webp",
        variant: "stationery",
      },
      {
        id: "bubu-pattern",
        label: "Padronagem & Grafismos",
        caption: "Estamparia, texturas e elementos dinâmicos da marca.",
        image: "/img/portfolio/identidade-visual/bubu/page-3.webp",
        variant: "packaging",
      },
      {
        id: "bubu-mockups",
        label: "Aplicações de Produto",
        caption: "Linha de embalagens, tags e materiais promocionais.",
        image: "/img/portfolio/identidade-visual/bubu/page-4.webp",
        variant: "social",
      },
      {
        id: "bubu-closing",
        label: "Assinatura Final",
        caption: "Visão consolidada do universo visual da marca.",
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
      "Apresentação completa de marca e posicionamento de produto artesanal, conectando identidade visual, embalagens e universo de consumo autêntico.",
    palette: ["#49593E", "#31A3C8", "#E69C24", "#1F1F1F"],
    deliverables: ["Naming", "Identidade Visual", "Embalagens", "Direção Criativa"],
    applications: [
      {
        id: "matte-mark",
        label: "Marca Principal",
        caption: "Assinatura tipográfica e símbolo institucional do Matte Club.",
        variant: "mark",
      },
      {
        id: "matte-packaging",
        label: "Embalagens & Rótulos",
        caption: "Linha de garrafas, latas e comunicação do produto no ponto de venda.",
        variant: "packaging",
      },
      {
        id: "matte-stationery",
        label: "Papelaria & Merchandising",
        caption: "Materiais institucionais, copos personalizados e adesivos.",
        variant: "stationery",
      },
      {
        id: "matte-social",
        label: "Universo Digital",
        caption: "Direção de arte fotográfica e presença nas redes sociais.",
        variant: "social",
      },
    ],
  },
  {
    id: "id-kora-roastery",
    client: "Kora Coffee Roastery",
    segment: "Alimentos & Bebidas",
    summary:
      "Rebranding completo com linguagem editorial marcante para embalagens especiais, ponto de venda e materiais de marca.",
    palette: ["#1B1615", "#F3EDE4", "#C86D43", "#8A3FFC"],
    deliverables: ["Rebranding", "Embalagens", "PDV", "Guidelines"],
    applications: [
      {
        id: "kora-mark",
        label: "Marca principal",
        caption: "Logotipo personalizado e símbolo de torrefação artesanal.",
        variant: "mark",
      },
      {
        id: "kora-packaging",
        label: "Embalagens",
        caption: "Linha de pacotes 250g, rótulos de origem e copos personalizados.",
        variant: "packaging",
      },
      {
        id: "kora-stationery",
        label: "Cardápio & Tags",
        caption: "Sistema impresso de notas sensoriais e cartão fidelidade.",
        variant: "stationery",
      },
      {
        id: "kora-social",
        label: "Redes sociais",
        caption: "Direção visual de campanhas sazonais e lançamentos de microlotes.",
        variant: "social",
      },
    ],
  },
  {
    id: "id-vitale-instituto",
    client: "Instituto Vitale",
    segment: "Saúde & Bem-estar",
    summary:
      "Identidade visual contemporânea construída para transmitir precisão clínica, acolhimento humano e autoridade médica.",
    palette: ["#101820", "#F6F7F9", "#6C2BFF", "#4A90A4"],
    deliverables: ["Branding", "Identidade Visual", "Sinalização", "Social"],
    applications: [
      {
        id: "vitale-mark",
        label: "Marca principal",
        caption: "Símbolo modular e família de submarcas para especialidades.",
        variant: "mark",
      },
      {
        id: "vitale-signage",
        label: "Ambientação",
        caption: "Sinalização interna de consultórios, recepção e uniformes.",
        variant: "signage",
      },
      {
        id: "vitale-stationery",
        label: "Kit Paciente",
        caption: "Receituários, pastas de exames e brindes de boas-vindas.",
        variant: "stationery",
      },
      {
        id: "vitale-social",
        label: "Presença digital",
        caption: "Templates informativos e sistema de ícones proprietários.",
        variant: "social",
      },
    ],
  },
  {
    id: "id-altum-construtora",
    client: "Altum Empreendimentos",
    segment: "Incorporação & Construção",
    summary:
      "Posicionamento visual sólido e arquitetônico pensado para lançamentos de alto padrão, estandes e materiais comerciais.",
    palette: ["#0E0E12", "#E9E9EC", "#7C3AED", "#B5A898"],
    deliverables: ["Naming", "Marca", "Book Comercial", "OOH"],
    applications: [
      {
        id: "altum-mark",
        label: "Marca principal",
        caption: "Símbolo ascendente e tipografia geométrica de alto impacto.",
        variant: "mark",
      },
      {
        id: "altum-signage",
        label: "Estande & OOH",
        caption: "Tapumes de obra, outdoors e fachadas de estande de vendas.",
        variant: "signage",
      },
      {
        id: "altum-stationery",
        label: "Book impresso",
        caption: "Catálogo de empreendimentos e folder comercial de luxo.",
        variant: "stationery",
      },
      {
        id: "altum-packaging",
        label: "Kit Entrega",
        caption: "Caixa rígida de entrega de chaves e manual do proprietário.",
        variant: "packaging",
      },
    ],
  },
];

export const FEEDS_CONTENT = {
  title: "FEEDS DE CLIENTES",
  subtitle: "Feeds que construímos juntos.",
  swipeHint: "Deslize ou use as setas para navegar",
} as const;

export const CLIENT_FEEDS: readonly ClientFeedItem[] = [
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
