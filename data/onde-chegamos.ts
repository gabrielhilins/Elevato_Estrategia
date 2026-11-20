export type FlagCode = "br" | "us" | "pt" | "es" | "rj" | "mg";

export type DestinationId = "es" | "rj" | "bh" | "us" | "pt";

export interface HighlightedTerritory {
  id: DestinationId;
  name: string;
  flag: FlagCode;
  kind: "state" | "country";
  /** Código IBGE UF (para estados do Brasil) ou ISO numérico (para países no world-atlas) */
  geoCode: string;
  /** Coordenada geográfica [lng, lat] exata do ponto destacado */
  center: [number, number];
  /** Offset do rótulo relativo ao ponto [dx, dy] em px base (referência 500px) para evitar sobreposição */
  labelOffset: [number, number];
  /** Rotação alvo [lambda, phi] e zoom ideal ao focar individualmente */
  focusRotation: [number, number];
  focusZoom: number;
  /** Cor de preenchimento nas paletas Light e Dark da Elevato */
  fillLight: string;
  fillDark: string;
  hoverLight: string;
  hoverDark: string;
  pulseDelay: number;
}

export const ONDE_CHEGAMOS_CONTENT = {
  title: "ONDE CHEGAMOS",
  exploreHint: "Arraste para explorar ou toque em um destino",
} as const;

export const HIGHLIGHTED_TERRITORIES: readonly HighlightedTerritory[] = [
  {
    id: "es",
    name: "Espírito Santo",
    flag: "es",
    kind: "state",
    geoCode: "32",
    center: [-40.31, -20.15],
    labelOffset: [86, -54],
    focusRotation: [41.5, 20.4],
    focusZoom: 3.0,
    fillLight: "#C526FF",
    fillDark: "#D04BFF",
    hoverLight: "#D24AFF",
    hoverDark: "#E280FF",
    pulseDelay: 0,
  },
  {
    id: "rj",
    name: "Rio de Janeiro",
    flag: "rj",
    kind: "state",
    geoCode: "33",
    center: [-43.17, -22.75],
    labelOffset: [16, 78],
    focusRotation: [42.8, 21.8],
    focusZoom: 3.0,
    fillLight: "#8A3FFC",
    fillDark: "#9A57FF",
    hoverLight: "#A05EFF",
    hoverDark: "#B480FF",
    pulseDelay: 0.55,
  },
  {
    id: "bh",
    name: "Belo Horizonte",
    flag: "mg",
    kind: "state",
    geoCode: "31",
    center: [-43.94, -19.92],
    labelOffset: [-92, -62],
    focusRotation: [43.5, 20.0],
    focusZoom: 3.0,
    fillLight: "#6C2BFF",
    fillDark: "#7C3EFF",
    hoverLight: "#7F44FF",
    hoverDark: "#9562FF",
    pulseDelay: 1.1,
  },
  {
    id: "us",
    name: "Estados Unidos",
    flag: "us",
    kind: "country",
    geoCode: "840",
    center: [-97.5, 39.2],
    labelOffset: [0, -56],
    focusRotation: [96.0, -37.0],
    focusZoom: 1.32,
    fillLight: "#6C2BFF",
    fillDark: "#7C3EFF",
    hoverLight: "#8245FF",
    hoverDark: "#9A66FF",
    pulseDelay: 0.75,
  },
  {
    id: "pt",
    name: "Portugal",
    flag: "pt",
    kind: "country",
    geoCode: "620",
    center: [-8.2, 39.55],
    labelOffset: [0, -52],
    focusRotation: [9.0, -39.2],
    focusZoom: 1.85,
    fillLight: "#9A35FF",
    fillDark: "#AE55FF",
    hoverLight: "#B35CFF",
    hoverDark: "#C780FF",
    pulseDelay: 1.4,
  },
];
