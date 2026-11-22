export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  /** Caminho opcional da foto do cliente em /public (ex.: /img/depoimentos/ryan.jpg) */
  avatar?: string;
}

export const DEPOIMENTOS_CONTENT = {
  title: "Depoimentos",
  subtitle: "O que nossos clientes dizem",
} as const;

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "ryan-ampla-moveis",
    author: "Ryan",
    role: "Proprietário da franquia",
    company: "Ampla Móveis",
    avatar: "/img/feedbacks/ampla moveis.webp",
    quote:
      "A Elevato mudou a forma como a Ampla Móveis é vista. Com criativos visualmente mais atrativos e estratégicos nossas campanhas passaram a performar melhor, sentimos um aumento nas vendas.",
  },
  {
    id: "vandre-aert-clube-da-vale",
    author: "Vandré Galvão",
    role: "Diretor institucional do",
    company: "Aert Clube da Vale",
    avatar: "/img/feedbacks/aert.webp",
    quote:
      "Trabalhei com a Palloma e posso afirmar que seu grande diferencial está na dedicação e na qualidade das entregas. Ela cuida de cada detalhe como se a marca fosse sua, e isso se reflete nos resultados. Tenho certeza de que a Elevato carrega essa mesma essência.",
  },
  {
    id: "pollyana-amor-grafico",
    author: "Pollyana",
    role: "Proprietária da",
    company: "Amor Gráfico",
    avatar: "/img/feedbacks/amorgrafico.webp",
    quote:
      "A equipe da Elevato transformou completamente o posicionamento da Amor Gráfico. Hoje nossa marca comunica o valor que a gente sempre teve.",
  },
  {
    id: "liege-mpt",
    author: "Liege Nogueira",
    role: "Chefe de comunicação do",
    company: "Ministério Público do Trabalho",
    avatar: "/img/feedbacks/mpt.webp",
    quote:
      "Trabalhar com a Palloma é ter ao lado uma jornalista que domina a comunicação de verdade, unindo visão estratégica, sensibilidade e um compromisso admirável com a excelência. Extremamente inteligente e sempre à frente, tenho certeza de que a Elevato reflete esse mesmo padrão.",
  },
  {
    id: "quezia-constance",
    author: "Quézia",
    role: "Proprietária da",
    company: "Constance",
    avatar: "/img/feedbacks/constance.webp",
    quote:
      "Inauguramos nova unidade e aumentamos também as vendas com conteúdo mais posicionado e tráfego-pago. Uma parceria que existe algum tempo e só evolui.",
  },
];
