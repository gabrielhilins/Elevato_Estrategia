export type ServiceIconKey =
  | "share"
  | "edit"
  | "video"
  | "zap"
  | "calendar"
  | "smartphone"
  | "layers"
  | "type"
  | "compass"
  | "pen"
  | "book"
  | "refresh"
  | "map"
  | "search"
  | "chart"
  | "sliders"
  | "globe"
  | "layout"
  | "cpu";

export interface ServiceDeliverable {
  label: string;
  icon: ServiceIconKey;
}

export interface ServiceItem {
  id: string;
  name: string;
  image: string;
  description: string;
  deliverables: ServiceDeliverable[];
  ctaLabel: string;
  featured?: boolean;
  badge?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "elevato-base",
    name: "Elevato Base",
    image: "/img/servicos/elevato base.webp",
    description:
      "Construção e evolução da marca. Porque antes de uma marca ser lembrada, ela precisa **ser reconhecida**.",
    deliverables: [
      { label: "Branding", icon: "layers" },
      { label: "Naming", icon: "type" },
      { label: "Posicionamento", icon: "compass" },
      { label: "Identidade visual e verbal", icon: "pen" },
      { label: "Diretrizes de marca (guidelines)", icon: "book" },
      { label: "Rebranding", icon: "refresh" },
    ],
    ctaLabel: "Quero o Elevato Base",
  },
  {
    id: "elevato-movimento",
    name: "Elevato Movimento",
    image: "/img/servicos/elevato movimento.webp",
    description:
      "Audiovisual e presença em tempo real. Transformamos estratégia em imagem, narrativa e presença.",
    deliverables: [
      { label: "Vídeos para redes sociais", icon: "video" },
      { label: "Vídeos institucionais", icon: "video" },
      { label: "Cobertura de stories em tempo real", icon: "zap" },
      { label: "Stories programados", icon: "calendar" },
      { label: "Stories manuais", icon: "smartphone" },
    ],
    ctaLabel: "Quero o Elevato Movimento",
  },
  {
    id: "elevato-pulso",
    name: "Elevato Pulso",
    image: "/img/servicos/elevato pulso.webp",
    badge: "Carro-chefe",
    description:
      "Presença constante e estratégica nas redes sociais unindo conteúdo criativo, audiovisual e ritmo diário.",
    deliverables: [
      { label: "Gestão de redes sociais", icon: "share" },
      { label: "Gestão de Tráfego-Pago", icon: "zap" },
      { label: "Produção de conteúdo/inbound marketing", icon: "edit" },
      { label: "Calendário de conteúdos", icon: "calendar" },
      { label: "Pesquisa de mercado", icon: "chart" },
      { label: "Criativos e posts", icon: "layout" },
    ],
    ctaLabel: "Quero o Elevato Pulso",
    featured: true,
  },
  {
    id: "elevato-rota",
    name: "Elevato Rota",
    image: "/img/servicos/elevato rota.webp",
    description:
      "Planejamento estratégico de marketing guiado por análise e direção criativa orientada a resultado.",
    deliverables: [
      { label: "Planejamento estratégico de marketing", icon: "map" },
      { label: "Planejamento estratégico de conteúdo e redes sociais", icon: "share" },
      { label: "Diagnóstico de marca", icon: "search" },
      { label: "Pesquisa de mercado", icon: "chart" },
      { label: "Alinhamento visual", icon: "sliders" },
    ],
    ctaLabel: "Quero o Elevato Rota",
  },
  {
    id: "elevato-tecnologia",
    name: "Elevato Tecnologia",
    image: "/img/servicos/elevato tecnologia.webp",
    description:
      "Criamos **estruturas digitais** para tornar a presença da marca mais inteligente, conectada e escalável.",
    deliverables: [
      { label: "Sites", icon: "globe" },
      { label: "Landing pages", icon: "layout" },
      { label: "Automação", icon: "cpu" },
    ],
    ctaLabel: "Quero o Elevato Tecnologia",
  },
];

export const FEATURED_SERVICE_INDEX = Math.max(
  0,
  SERVICES.findIndex((service) => service.featured),
);
