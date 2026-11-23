export type FlagCode = "br" | "us" | "pt" | "es" | "rj" | "mg";

export type TerritoryId = "es" | "rj" | "mg" | "us" | "pt";

export type MarkerId = "es" | "rj" | "mg" | "us" | "pt";

/** Território preenchido em destaque no globo (estados do Brasil ou países) */
export interface HighlightedTerritory {
  id: TerritoryId;
  kind: "state" | "country";
  /** Código IBGE UF (estados do Brasil) ou ISO numérico (países no world-atlas) */
  geoCode: string;
  fillLight: string;
  fillDark: string;
}

/** Marcador fixo (sempre visível de cara) com rótulo legível sobre o globo */
export interface GlobeMarker {
  id: MarkerId;
  name: string;
  detail?: string;
  /** Coordenada geográfica [lng, lat] do ponto */
  center: [number, number];
  /** Posição do rótulo em relação ao ponto (estados vizinhos usam lados diferentes para não sobrepor) */
  placement: "top" | "bottom" | "left" | "right";
  /** Rotação [lambda, phi] e zoom ao tocar no rótulo */
  focusRotation: [number, number];
  focusZoom: number;
}

export const ONDE_CHEGAMOS_CONTENT = {
  title: "Onde chegamos",
  subtitle: "Do Espírito Santo para o Mundo",
  exploreHint: "Arraste para girar • use + / − para aproximar",
} as const;

/** Vista inicial: Brasil, Estados Unidos e Portugal visíveis ao mesmo tempo, sem esperar animação */
export const GLOBE_INITIAL_VIEW = {
  rotation: [52, -12] as [number, number],
  zoom: 1.08,
};

export const GLOBE_ZOOM_LIMITS = { min: 0.9, max: 6 } as const;

export const GLOBE_MARKERS: readonly GlobeMarker[] = [
  {
    id: "es",
    name: "Espírito Santo",
    center: [-40.31, -20.15],
    placement: "right",
    focusRotation: [41.8, 20.6],
    focusZoom: 4.6,
  },
  {
    id: "rj",
    name: "Rio de Janeiro",
    center: [-43.17, -22.75],
    placement: "bottom",
    focusRotation: [42.6, 21.2],
    focusZoom: 4.6,
  },
  {
    id: "mg",
    name: "Minas Gerais",
    center: [-43.94, -19.92],
    placement: "left",
    focusRotation: [43.4, 19.8],
    focusZoom: 4.6,
  },
  {
    id: "us",
    name: "Estados Unidos",
    center: [-97.5, 39.2],
    placement: "top",
    focusRotation: [97.5, -38],
    focusZoom: 1.7,
  },
  {
    id: "pt",
    name: "Portugal",
    center: [-8.2, 39.55],
    placement: "top",
    focusRotation: [8.2, -39.5],
    focusZoom: 3.4,
  },
];

export const HIGHLIGHTED_TERRITORIES: readonly HighlightedTerritory[] = [
  { id: "es", kind: "state", geoCode: "32", fillLight: "#C526FF", fillDark: "#D04BFF" },
  { id: "rj", kind: "state", geoCode: "33", fillLight: "#8A3FFC", fillDark: "#9A57FF" },
  { id: "mg", kind: "state", geoCode: "31", fillLight: "#6C2BFF", fillDark: "#7C3EFF" },
  { id: "us", kind: "country", geoCode: "840", fillLight: "#6C2BFF", fillDark: "#7C3EFF" },
  { id: "pt", kind: "country", geoCode: "620", fillLight: "#9A35FF", fillDark: "#AE55FF" },
];
