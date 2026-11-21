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
      "A Elevato mudou a forma como a Ampla Móveis é vista nas redes. Com criativos mais estratégicos, o perfil passou a vender de verdade, e sentimos isso nas vendas.",
  },
  {
    id: "vandre-aert-clube-da-vale",
    author: "Vandré Galvão",
    role: "Diretor institucional do",
    company: "Aert Clube da Vale",
    avatar: "/img/feedbacks/aert.webp",
    quote:
      "O que diferencia a Palloma é a entrega. Ela se dedica a cada detalhe como se a marca fosse dela, e isso aparece no resultado.",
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
      "Trabalhar com a Palloma é ter ao lado uma profissional que domina comunicação de verdade, com rigor, sensibilidade e compromisso.",
  },
  {
    id: "quezia-constance",
    author: "Quézia",
    role: "Proprietária da",
    company: "Constance",
    avatar: "/img/feedbacks/constance.webp",
    quote:
      "Vendas cada vez mais em alta e uma nova unidade de franquia e produtos cada vez mais desejados. Uma parceria que já existe há algum tempo e só evolui.",
  },
];
