"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { geoContains, geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { FiPause, FiPlay } from "react-icons/fi";
import worldAtlasRaw from "world-atlas/countries-110m.json";
import brazilStatesRaw from "@/data/brazil-states.topo.json";
import { useTheme } from "@/components/theme/ThemeProvider";
import {
  HIGHLIGHTED_TERRITORIES,
  type DestinationId,
  type HighlightedTerritory,
} from "@/data/onde-chegamos";

type CountryFeature = Feature<Geometry, { name?: string }>;
type BrazilStateFeature = Feature<Geometry, { codarea?: string }>;

const BRAZIL_ISO_ID = "076";

/**
 * Coreografia cinematográfica do tour:
 * 1. Sudeste do Brasil aproximado (ES, RJ e Belo Horizonte bem distinguíveis)
 * 2. Afastamento + giro suave até os Estados Unidos
 * 3. Giro pelo Atlântico até Portugal (com leve aproximação)
 * 4. Retorno suave ao Sudeste do Brasil
 */
interface TourCameraState {
  lambda: number;
  phi: number;
  zoom: number;
  labelOpacities: Record<DestinationId, number>;
}

const SUDESTE_VIEW = { lambda: 42.5, phi: 20.8, zoom: 3.0 } as const;
const USA_VIEW = { lambda: 96.0, phi: -37.0, zoom: 1.32 } as const;
const PORTUGAL_VIEW = { lambda: 9.0, phi: -39.2, zoom: 1.85 } as const;

const TOUR_TOTAL_SECONDS = 17.0;

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Interpolação de zoom com afastamento intermediário natural ("afastar e girar") */
function lerpZoomWithDip(fromZoom: number, toZoom: number, dipZoom: number, rawT: number): number {
  const t = Math.max(0, Math.min(1, rawT));
  const split = 0.44;
  if (t < split) {
    return lerp(fromZoom, dipZoom, easeInOutCubic(t / split));
  }
  return lerp(dipZoom, toZoom, easeInOutCubic((t - split) / (1 - split)));
}

function evaluateTourAt(elapsedSec: number): TourCameraState {
  const t = ((elapsedSec % TOUR_TOTAL_SECONDS) + TOUR_TOTAL_SECONDS) % TOUR_TOTAL_SECONDS;

  const opacities: Record<DestinationId, number> = {
    es: 0,
    rj: 0,
    bh: 0,
    us: 0,
    pt: 0,
  };

  // Fase 1: Sudeste do Brasil aproximado (0.0s → 4.6s)
  if (t < 4.6) {
    const p = t / 4.6;
    const drift = Math.sin(p * Math.PI) * 1.4;
    const fadeIn = Math.min(1, t / 0.55);
    opacities.es = fadeIn;
    opacities.rj = fadeIn;
    opacities.bh = fadeIn;
    return {
      lambda: SUDESTE_VIEW.lambda + drift,
      phi: SUDESTE_VIEW.phi - drift * 0.35,
      zoom: SUDESTE_VIEW.zoom,
      labelOpacities: opacities,
    };
  }

  // Transição 1 → 2: Afasta do Sudeste e gira até os Estados Unidos (4.6s → 7.4s)
  if (t < 7.4) {
    const raw = (t - 4.6) / 2.8;
    const e = easeInOutCubic(raw);
    const sudesteFade = Math.max(0, 1 - raw / 0.3);
    const usaFade = Math.max(0, (raw - 0.68) / 0.32);
    opacities.es = sudesteFade;
    opacities.rj = sudesteFade;
    opacities.bh = sudesteFade;
    opacities.us = usaFade;
    return {
      lambda: lerp(SUDESTE_VIEW.lambda, USA_VIEW.lambda, e),
      phi: lerp(SUDESTE_VIEW.phi, USA_VIEW.phi, e),
      zoom: lerpZoomWithDip(SUDESTE_VIEW.zoom, USA_VIEW.zoom, 1.08, raw),
      labelOpacities: opacities,
    };
  }

  // Fase 2: Estados Unidos em foco (7.4s → 10.0s)
  if (t < 10.0) {
    const p = (t - 7.4) / 2.6;
    const drift = Math.sin(p * Math.PI) * 2.0;
    opacities.us = 1;
    return {
      lambda: USA_VIEW.lambda - drift,
      phi: USA_VIEW.phi,
      zoom: USA_VIEW.zoom,
      labelOpacities: opacities,
    };
  }

  // Transição 2 → 3: Gira pelo Atlântico Norte até Portugal (10.0s → 12.2s)
  if (t < 12.2) {
    const raw = (t - 10.0) / 2.2;
    const e = easeInOutCubic(raw);
    opacities.us = Math.max(0, 1 - raw / 0.32);
    opacities.pt = Math.max(0, (raw - 0.65) / 0.35);
    return {
      lambda: lerp(USA_VIEW.lambda, PORTUGAL_VIEW.lambda, e),
      phi: lerp(USA_VIEW.phi, PORTUGAL_VIEW.phi, e),
      zoom: lerpZoomWithDip(USA_VIEW.zoom, PORTUGAL_VIEW.zoom, 1.12, raw),
      labelOpacities: opacities,
    };
  }

  // Fase 3: Portugal em foco (12.2s → 14.6s)
  if (t < 14.6) {
    const p = (t - 12.2) / 2.4;
    const drift = Math.sin(p * Math.PI) * 1.6;
    opacities.pt = 1;
    return {
      lambda: PORTUGAL_VIEW.lambda + drift,
      phi: PORTUGAL_VIEW.phi,
      zoom: PORTUGAL_VIEW.zoom,
      labelOpacities: opacities,
    };
  }

  // Transição 3 → 1: Afasta de Portugal e retorna ao Sudeste do Brasil (14.6s → 17.0s)
  const raw = (t - 14.6) / 2.4;
  const e = easeInOutCubic(raw);
  opacities.pt = Math.max(0, 1 - raw / 0.3);
  const sudesteIn = Math.max(0, (raw - 0.7) / 0.3);
  opacities.es = sudesteIn;
  opacities.rj = sudesteIn;
  opacities.bh = sudesteIn;
  return {
    lambda: lerp(PORTUGAL_VIEW.lambda, SUDESTE_VIEW.lambda, e),
    phi: lerp(PORTUGAL_VIEW.phi, SUDESTE_VIEW.phi, e),
    zoom: lerpZoomWithDip(PORTUGAL_VIEW.zoom, SUDESTE_VIEW.zoom, 1.12, raw),
    labelOpacities: opacities,
  };
}

const COUNTRY_HIGHLIGHT_MAP = new Map<string, HighlightedTerritory>(
  HIGHLIGHTED_TERRITORIES.filter((t) => t.kind === "country").map((t) => [
    t.geoCode,
    t,
  ]),
);

const STATE_HIGHLIGHT_MAP = new Map<string, HighlightedTerritory>(
  HIGHLIGHTED_TERRITORIES.filter((t) => t.kind === "state").map((t) => [
    t.geoCode,
    t,
  ]),
);

// Decodifica TopoJSON uma única vez no módulo
const worldTopology = worldAtlasRaw as unknown as Topology<{
  countries: GeometryCollection<{ name?: string }>;
}>;
const worldCountriesCollection = feature(
  worldTopology,
  worldTopology.objects.countries,
) as FeatureCollection<Geometry, { name?: string }>;

const OTHER_COUNTRIES: CountryFeature[] = worldCountriesCollection.features.filter(
  (f) => String(f.id) !== BRAZIL_ISO_ID,
);

const brazilTopology = brazilStatesRaw as unknown as Topology<{
  BRUF: GeometryCollection<{ codarea?: string }>;
}>;
const BRAZIL_STATES: BrazilStateFeature[] = (
  feature(brazilTopology, brazilTopology.objects.BRUF) as FeatureCollection<
    Geometry,
    { codarea?: string }
  >
).features;

const GRATICULE = geoGraticule10();
const SPHERE = { type: "Sphere" } as const;

interface HighlightedFeatureEntry {
  territory: HighlightedTerritory;
  feature: Feature<Geometry>;
}

const HIGHLIGHTED_FEATURES: HighlightedFeatureEntry[] = [
  ...BRAZIL_STATES.flatMap((stateFeature) => {
    const code = String(stateFeature.properties?.codarea ?? stateFeature.id ?? "");
    const territory = STATE_HIGHLIGHT_MAP.get(code);
    return territory ? [{ territory, feature: stateFeature }] : [];
  }),
  ...OTHER_COUNTRIES.flatMap((countryFeature) => {
    const code = String(countryFeature.id ?? "");
    const territory = COUNTRY_HIGHLIGHT_MAP.get(code);
    return territory ? [{ territory, feature: countryFeature }] : [];
  }),
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, height / 2, width / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function shortestDegDiff(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

export interface GlobePulseProps {
  className?: string;
}

export function GlobePulse({ className = "" }: GlobePulseProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isPaused, setIsPaused] = useState(false);

  const isDarkRef = useRef(isDark);
  const pausedRef = useRef(false);

  const rotationRef = useRef<[number, number, number]>([
    SUDESTE_VIEW.lambda,
    SUDESTE_VIEW.phi,
    0,
  ]);
  const velocityRef = useRef<{ lambda: number; phi: number }>({ lambda: 0, phi: 0 });
  const targetZoomRef = useRef<number>(SUDESTE_VIEW.zoom);
  const currentZoomRef = useRef<number>(SUDESTE_VIEW.zoom);

  const isVisibleRef = useRef(false);
  const hoveredIdRef = useRef<DestinationId | null>(null);
  const tourElapsedRef = useRef(0);
  const lastFrameTimeRef = useRef<number | null>(null);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    lastX: number;
    lastY: number;
    moved: boolean;
  } | null>(null);

  const sizeRef = useRef(500);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const hitTestTerritory = useCallback(
    (localX: number, localY: number): HighlightedTerritory | null => {
      const size = sizeRef.current;
      if (size <= 0) return null;

      const baseRadius = size * 0.455;
      const scale = baseRadius * currentZoomRef.current;
      const visibleRadius = Math.min(scale, baseRadius * 1.035);
      const projection = geoOrthographic()
        .scale(scale)
        .translate([size / 2, size / 2])
        .rotate(rotationRef.current)
        .clipAngle(90);

      const dxCenter = localX - size / 2;
      const dyCenter = localY - size / 2;
      if (dxCenter * dxCenter + dyCenter * dyCenter > visibleRadius * visibleRadius) {
        return null;
      }

      const inverted = projection.invert?.([localX, localY]);
      if (!inverted) return null;

      for (const entry of HIGHLIGHTED_FEATURES) {
        if (geoContains(entry.feature, inverted)) {
          return entry.territory;
        }
      }

      let closest: { territory: HighlightedTerritory; dist: number } | null = null;
      for (const territory of HIGHLIGHTED_TERRITORIES) {
        const projected = projection(territory.center);
        if (!projected) continue;
        const dist = Math.hypot(localX - projected[0], localY - projected[1]);
        const threshold = territory.id === "us" ? 14 : 20;
        if (dist <= threshold && (!closest || dist < closest.dist)) {
          closest = { territory, dist };
        }
      }

      return closest?.territory ?? null;
    },
    [],
  );

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    // Movimentação livre apenas quando pausado
    if (!pausedRef.current) return;

    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
    velocityRef.current = { lambda: 0, phi: 0 };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas || !pausedRef.current) return;

      const rect = canvas.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (dragRef.current?.active) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;

        if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
          dragRef.current.moved = true;
          // Se estava muito aproximado (ex.: Sudeste), afasta suavemente ao arrastar para explorar o planeta todo
          if (targetZoomRef.current > 1.3) {
            targetZoomRef.current = 1.2;
          }
        }

        const sensitivity = 0.28 / Math.sqrt(currentZoomRef.current);
        const dLambda = dx * sensitivity;
        const dPhi = -dy * sensitivity;

        rotationRef.current[0] += dLambda;
        rotationRef.current[1] = Math.max(
          -62,
          Math.min(62, rotationRef.current[1] + dPhi),
        );

        velocityRef.current = { lambda: dLambda * 0.84, phi: dPhi * 0.84 };
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        canvas.style.cursor = "grabbing";
        return;
      }

      const hit = hitTestTerritory(localX, localY);
      hoveredIdRef.current = hit?.id ?? null;
      canvas.style.cursor = hit ? "pointer" : "grab";
    },
    [hitTestTerritory],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!pausedRef.current) return;

      const wasClick = dragRef.current && !dragRef.current.moved;
      if (dragRef.current) {
        try {
          e.currentTarget.releasePointerCapture?.(dragRef.current.pointerId);
        } catch {
          // ignora
        }
        dragRef.current = null;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;

      if (wasClick) {
        const rect = canvas.getBoundingClientRect();
        const hit = hitTestTerritory(e.clientX - rect.left, e.clientY - rect.top);
        hoveredIdRef.current = hit?.id ?? null;
      }

      canvas.style.cursor = hoveredIdRef.current ? "pointer" : "grab";
    },
    [hitTestTerritory],
  );

  const handlePointerLeave = useCallback(() => {
    if (!dragRef.current?.active) {
      hoveredIdRef.current = null;
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPaused((prev) => {
      const nextPaused = !prev;
      pausedRef.current = nextPaused;
      velocityRef.current = { lambda: 0, phi: 0 };
      hoveredIdRef.current = null;
      if (!nextPaused) {
        lastFrameTimeRef.current = null;
      } else {
        targetZoomRef.current = currentZoomRef.current;
      }
      return nextPaused;
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationId: number | null = null;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = (width: number) => {
      if (width <= 0) return;
      sizeRef.current = width;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(width * dpr);
    };

    const draw = (now: number) => {
      if (!isVisibleRef.current) {
        lastFrameTimeRef.current = null;
        animationId = window.requestAnimationFrame(draw);
        return;
      }

      const dt =
        lastFrameTimeRef.current !== null
          ? Math.min(0.05, (now - lastFrameTimeRef.current) / 1000)
          : 0;
      lastFrameTimeRef.current = now;

      const size = sizeRef.current;
      if (size <= 0) {
        animationId = window.requestAnimationFrame(draw);
        return;
      }

      let labelOpacities: Record<DestinationId, number> = {
        es: 0,
        rj: 0,
        bh: 0,
        us: 0,
        pt: 0,
      };

      // === MODO PLAY (TOUR AUTOMÁTICO) ===
      if (!pausedRef.current) {
        if (!prefersReducedMotion) {
          tourElapsedRef.current += dt;
        }
        const tourState = evaluateTourAt(tourElapsedRef.current);

        rotationRef.current[0] +=
          shortestDegDiff(rotationRef.current[0], tourState.lambda) * 0.14;
        rotationRef.current[1] += (tourState.phi - rotationRef.current[1]) * 0.14;
        currentZoomRef.current += (tourState.zoom - currentZoomRef.current) * 0.14;
        targetZoomRef.current = tourState.zoom;

        labelOpacities = tourState.labelOpacities;
      } else {
        // === MODO PAUSE (EXPLORAÇÃO LIVRE EM 360°) ===
        if (!dragRef.current?.active) {
          const vel = velocityRef.current;
          if (Math.abs(vel.lambda) > 0.005 || Math.abs(vel.phi) > 0.005) {
            rotationRef.current[0] += vel.lambda;
            rotationRef.current[1] = Math.max(
              -62,
              Math.min(62, rotationRef.current[1] + vel.phi),
            );
            vel.lambda *= 0.92;
            vel.phi *= 0.92;
          }
        }
        currentZoomRef.current += (targetZoomRef.current - currentZoomRef.current) * 0.1;

        const [rotLambda, rotPhi] = rotationRef.current;
        for (const territory of HIGHLIGHTED_TERRITORIES) {
          const lngDiff = ((territory.center[0] + rotLambda) * Math.PI) / 180;
          const lat1 = (territory.center[1] * Math.PI) / 180;
          const lat2 = (-rotPhi * Math.PI) / 180;
          const cosAngle =
            Math.sin(lat1) * Math.sin(lat2) +
            Math.cos(lat1) * Math.cos(lat2) * Math.cos(lngDiff);

          if (cosAngle > 0.35) {
            labelOpacities[territory.id] = Math.min(1, (cosAngle - 0.35) / 0.25);
          }
        }
      }

      const dark = isDarkRef.current;
      const baseRadius = size * 0.455;
      const scale = baseRadius * currentZoomRef.current;
      const rimRadius = Math.min(scale, baseRadius * 1.035);
      const cx = size / 2;
      const cy = size / 2;

      const projection = geoOrthographic()
        .scale(scale)
        .translate([cx, cy])
        .rotate(rotationRef.current)
        .clipAngle(90);

      const path = geoPath(projection, ctx);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // 1. Halo atmosférico suave ao redor da esfera
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        rimRadius * 0.82,
        cx,
        cy,
        rimRadius * 1.12,
      );
      if (dark) {
        haloGrad.addColorStop(0, "rgba(108, 43, 255, 0.24)");
        haloGrad.addColorStop(0.55, "rgba(138, 63, 252, 0.09)");
        haloGrad.addColorStop(1, "rgba(108, 43, 255, 0)");
      } else {
        haloGrad.addColorStop(0, "rgba(108, 43, 255, 0.11)");
        haloGrad.addColorStop(0.6, "rgba(138, 63, 252, 0.04)");
        haloGrad.addColorStop(1, "rgba(108, 43, 255, 0)");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, rimRadius * 1.12, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.fill();

      // Recorte circular rigoroso da esfera
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rimRadius, 0, Math.PI * 2);
      ctx.clip();

      // 2. Oceano com iluminação 3D sutil
      const oceanGrad = ctx.createRadialGradient(
        cx - rimRadius * 0.32,
        cy - rimRadius * 0.34,
        rimRadius * 0.08,
        cx,
        cy,
        rimRadius * 1.05,
      );
      if (dark) {
        oceanGrad.addColorStop(0, "#1B1A26");
        oceanGrad.addColorStop(0.58, "#101017");
        oceanGrad.addColorStop(1, "#08080D");
      } else {
        oceanGrad.addColorStop(0, "#FFFFFF");
        oceanGrad.addColorStop(0.62, "#F4F3F9");
        oceanGrad.addColorStop(1, "#E5E2F1");
      }

      ctx.beginPath();
      ctx.arc(cx, cy, rimRadius, 0, Math.PI * 2);
      ctx.fillStyle = oceanGrad;
      ctx.fill();

      // 3. Grade geográfica minimalista
      ctx.beginPath();
      path(GRATICULE);
      ctx.strokeStyle = dark ? "rgba(217, 199, 255, 0.055)" : "rgba(8, 8, 10, 0.045)";
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // 4. Países neutros
      const neutralCountryFill = dark ? "#1C1C25" : "#E7E6EE";
      const neutralCountryStroke = dark
        ? "rgba(247, 247, 245, 0.16)"
        : "rgba(8, 8, 10, 0.16)";

      for (const country of OTHER_COUNTRIES) {
        const code = String(country.id ?? "");
        if (COUNTRY_HIGHLIGHT_MAP.has(code)) continue;

        ctx.beginPath();
        path(country);
        ctx.fillStyle = neutralCountryFill;
        ctx.fill();
        ctx.strokeStyle = neutralCountryStroke;
        ctx.lineWidth = 0.65;
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      // 5. Estados neutros do Brasil (24 estados com divisórias nítidas)
      const neutralStateFill = dark ? "#22212E" : "#E2E0EC";
      const neutralStateStroke = dark
        ? "rgba(247, 247, 245, 0.24)"
        : "rgba(8, 8, 10, 0.24)";

      for (const state of BRAZIL_STATES) {
        const code = String(state.properties?.codarea ?? state.id ?? "");
        if (STATE_HIGHLIGHT_MAP.has(code)) continue;

        ctx.beginPath();
        path(state);
        ctx.fillStyle = neutralStateFill;
        ctx.fill();
        ctx.strokeStyle = neutralStateStroke;
        ctx.lineWidth = 0.65;
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      // 6. Territórios onde a Elevato chegou — preenchidos em destaque colorido
      for (const entry of HIGHLIGHTED_FEATURES) {
        const { territory, feature: geoFeature } = entry;
        const isHovered = pausedRef.current && hoveredIdRef.current === territory.id;

        ctx.save();
        ctx.beginPath();
        path(geoFeature);
        ctx.fillStyle = dark
          ? isHovered
            ? territory.hoverDark
            : territory.fillDark
          : isHovered
            ? territory.hoverLight
            : territory.fillLight;

        ctx.shadowColor = dark
          ? "rgba(197, 38, 255, 0.65)"
          : "rgba(108, 43, 255, 0.42)";
        ctx.shadowBlur = isHovered ? 16 : 9;
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        path(geoFeature);
        ctx.strokeStyle = dark
          ? isHovered
            ? "#FFFFFF"
            : "rgba(243, 232, 255, 0.88)"
          : "#FFFFFF";
        ctx.lineWidth = isHovered ? 1.35 : 0.95;
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      // 7. Ondas pulsantes e pontos luminosos nos 5 pontos exatos
      const timeSec = now / 1000;
      const [rotLambda, rotPhi] = rotationRef.current;

      for (const territory of HIGHLIGHTED_TERRITORIES) {
        const projected = projection(territory.center);
        if (!projected) continue;

        const lngDiff = ((territory.center[0] + rotLambda) * Math.PI) / 180;
        const lat1 = (territory.center[1] * Math.PI) / 180;
        const lat2 = (-rotPhi * Math.PI) / 180;
        const cosAngle =
          Math.sin(lat1) * Math.sin(lat2) +
          Math.cos(lat1) * Math.cos(lat2) * Math.cos(lngDiff);
        if (cosAngle < 0.08) continue;

        const [px, py] = projected;
        const isHovered = pausedRef.current && hoveredIdRef.current === territory.id;
        const visibilityAlpha = Math.min(1, (cosAngle - 0.08) / 0.25);

        if (!prefersReducedMotion) {
          const cycle = (((timeSec * 0.48 + territory.pulseDelay) % 1) + 1) % 1;
          const ringRadius =
            (4 + cycle * (isHovered ? 16 : 12)) * Math.min(currentZoomRef.current, 1.4);
          const ringAlpha = (1 - cycle) * 0.68 * visibilityAlpha;

          ctx.beginPath();
          ctx.arc(px, py, ringRadius, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(217, 199, 255, ${ringAlpha.toFixed(3)})`
            : `rgba(108, 43, 255, ${ringAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, isHovered ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * visibilityAlpha).toFixed(3)})`;
        ctx.fill();
      }

      // 8. Brilho especular suave
      const sheenGrad = ctx.createRadialGradient(
        cx - rimRadius * 0.36,
        cy - rimRadius * 0.38,
        rimRadius * 0.04,
        cx - rimRadius * 0.18,
        cy - rimRadius * 0.18,
        rimRadius * 0.85,
      );
      if (dark) {
        sheenGrad.addColorStop(0, "rgba(217, 199, 255, 0.09)");
        sheenGrad.addColorStop(0.5, "rgba(138, 63, 252, 0.02)");
        sheenGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0.42)");
        sheenGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.06)");
        sheenGrad.addColorStop(1, "rgba(108, 43, 255, 0.03)");
      }
      ctx.beginPath();
      path(SPHERE);
      ctx.fillStyle = sheenGrad;
      ctx.fill();

      ctx.restore();

      // 9. Borda externa nítida da esfera
      ctx.beginPath();
      ctx.arc(cx, cy, rimRadius, 0, Math.PI * 2);
      ctx.strokeStyle = dark
        ? "rgba(138, 63, 252, 0.36)"
        : "rgba(108, 43, 255, 0.24)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // 10. Rótulos legíveis com linhas-guia finas (desenhados fora do clip para nunca cortar no celular)
      const isCompact = size < 390;
      const offsetScale = size / 500;
      const fontSize = isCompact ? 11.5 : 13;
      const padX = isCompact ? 9 : 11;
      const pillH = isCompact ? 24 : 27;

      ctx.font = `600 ${fontSize}px Inter, ui-sans-serif, system-ui, sans-serif`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      for (const territory of HIGHLIGHTED_TERRITORIES) {
        const alpha = labelOpacities[territory.id];
        if (alpha <= 0.02) continue;

        const projected = projection(territory.center);
        if (!projected) continue;

        const [px, py] = projected;
        if (Math.hypot(px - cx, py - cy) > rimRadius - 2) continue;

        const textWidth = ctx.measureText(territory.name).width;
        const pillW = textWidth + padX * 2;

        const rawLx = px + territory.labelOffset[0] * offsetScale;
        const rawLy = py + territory.labelOffset[1] * offsetScale;
        const safePad = 6;
        const lx = Math.max(pillW / 2 + safePad, Math.min(size - pillW / 2 - safePad, rawLx));
        const ly = Math.max(pillH / 2 + safePad, Math.min(size - pillH / 2 - safePad, rawLy));

        ctx.save();
        ctx.globalAlpha = alpha;

        // Linha-guia delicada conectando o território ao rótulo
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(lx, ly);
        ctx.strokeStyle = dark
          ? "rgba(217, 199, 255, 0.72)"
          : "rgba(108, 43, 255, 0.62)";
        ctx.lineWidth = 1.15;
        ctx.stroke();

        // Ponto âncora no mapa
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "#F7F7F5" : "#6C2BFF";
        ctx.fill();

        // Pílula legível (alto contraste em claro e escuro)
        const rx = lx - pillW / 2;
        const ry = ly - pillH / 2;
        ctx.shadowColor = dark ? "rgba(0, 0, 0, 0.55)" : "rgba(23, 23, 28, 0.14)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 3;

        drawRoundedRect(ctx, rx, ry, pillW, pillH, pillH / 2);
        ctx.fillStyle = dark
          ? "rgba(18, 17, 25, 0.92)"
          : "rgba(255, 255, 255, 0.95)";
        ctx.fill();

        ctx.shadowColor = "transparent";
        ctx.strokeStyle = dark
          ? "rgba(217, 199, 255, 0.34)"
          : "rgba(108, 43, 255, 0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = dark ? "#F7F7F5" : "#08080A";
        ctx.fillText(territory.name, lx, ly + 0.5);

        ctx.restore();
      }

      ctx.restore();

      if (isVisibleRef.current) {
        animationId = window.requestAnimationFrame(draw);
      } else {
        animationId = null;
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0]?.contentRect.width ?? root.offsetWidth);
      if (nextWidth > 0) {
        syncCanvasSize(nextWidth);
      }
    });
    resizeObserver.observe(root);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        isVisibleRef.current = visible;
        if (visible) {
          if (!pausedRef.current) {
            lastFrameTimeRef.current = null;
          }
          if (animationId === null) {
            animationId = window.requestAnimationFrame(draw);
          }
        } else if (animationId !== null) {
          window.cancelAnimationFrame(animationId);
          animationId = null;
        }
      },
      { threshold: 0.15 },
    );
    intersectionObserver.observe(root);

    if (root.offsetWidth > 0) {
      syncCanvasSize(Math.round(root.offsetWidth));
    }

    animationId = window.requestAnimationFrame(draw);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (animationId !== null) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative aspect-square w-full select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        aria-label="Globo interativo em rotação destacando Espírito Santo, Rio de Janeiro, Belo Horizonte, Estados Unidos e Portugal"
        className={`h-full w-full rounded-full ${isPaused ? "cursor-grab" : "cursor-default"}`}
        style={{ touchAction: isPaused ? "none" : "pan-y" }}
      />

      {/* Botão único discreto de Play / Pause */}
      <button
        type="button"
        onClick={togglePlayPause}
        aria-pressed={isPaused}
        aria-label={isPaused ? "Retomar rotação do globo" : "Pausar globo para explorar livremente"}
        title={isPaused ? "Retomar rotação" : "Pausar para explorar"}
        className={`liquid-glass absolute -right-1 bottom-2 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 hover:border-brand/55 sm:bottom-3 sm:right-0 sm:h-10 sm:w-10 ${
          isPaused
            ? "border-brand/50 text-brand dark:border-brand-accent/60 dark:text-brand-lilac"
            : "text-primary hover:text-brand dark:hover:text-brand-lilac"
        }`}
      >
        {isPaused ? (
          <FiPlay aria-hidden="true" className="h-4 w-4 translate-x-[1px]" />
        ) : (
          <FiPause aria-hidden="true" className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
