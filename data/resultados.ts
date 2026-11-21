export interface MetricItem {
  id: string;
  target: number;
  label: string;
  srText: string;
  duration: number;
}

export const RESULTADOS_METRICS: readonly MetricItem[] = [
  {
    id: "videos",
    target: 4000,
    label: "Vídeos",
    srText: "Mais de 4 mil vídeos",
    duration: 1550,
  },
  {
    id: "copies",
    target: 5000,
    label: "Copies",
    srText: "Mais de 5 mil copies",
    duration: 1800,
  },
  {
    id: "designs",
    target: 2000,
    label: "Designs",
    srText: "Mais de 2 mil designs",
    duration: 1350,
  },
];

/**
 * Rampa "Noite Violeta" extraída dos criativos da Elevato (preto-violeta → índigo → neblina lilás).
 * Substitui o roxo elétrico chapado; o brilho lilás fica no fim da rampa, longe do bloco de texto.
 */
export const RESULTADOS_GRAINIENT_COLORS = [
  "#05030A",
  "#1B0B33",
  "#2E1055",
  "#4C2F85",
  "#6A549C",
];

export const RESULTADOS_CONTENT = {
  titlePrefix: "Em",
  titleSuffix: "números",
  supportText:
    "Tudo feito por uma equipe própria e presencial: publicitários, designers, filmmakers, editores de vídeo, programadores e gestores de tráfego.",
  supportHighlight: "Não terceirizamos nada.",
} as const;
