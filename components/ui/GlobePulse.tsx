"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { FiMinus, FiPlus, FiRotateCcw } from "react-icons/fi";
import worldAtlasRaw from "world-atlas/countries-110m.json";
import brazilStatesRaw from "@/data/brazil-states.topo.json";
import { useTheme } from "@/components/theme/ThemeProvider";
import {
  GLOBE_INITIAL_VIEW,
  GLOBE_MARKERS,
  GLOBE_ZOOM_LIMITS,
  HIGHLIGHTED_TERRITORIES,
  type GlobeMarker,
  type HighlightedTerritory,
} from "@/data/onde-chegamos";

type GeoFeature = Feature<Geometry, { name?: string; codarea?: string }>;

const BRAZIL_ISO_ID = "076";
const PHI_LIMIT = 80;

/* ============ Geometria decodificada uma única vez no módulo ============ */
const worldTopology = worldAtlasRaw as unknown as Topology<{
  countries: GeometryCollection<{ name?: string }>;
}>;
const OTHER_COUNTRIES: GeoFeature[] = (
  feature(worldTopology, worldTopology.objects.countries) as FeatureCollection<
    Geometry,
    { name?: string }
  >
).features.filter((f) => String(f.id) !== BRAZIL_ISO_ID);

const brazilTopology = brazilStatesRaw as unknown as Topology<{
  BRUF: GeometryCollection<{ codarea?: string }>;
}>;
const BRAZIL_STATES: GeoFeature[] = (
  feature(brazilTopology, brazilTopology.objects.BRUF) as FeatureCollection<
    Geometry,
    { codarea?: string }
  >
).features;

const territoryByCode = (kind: HighlightedTerritory["kind"]) =>
  new Map(HIGHLIGHTED_TERRITORIES.filter((t) => t.kind === kind).map((t) => [t.geoCode, t]));
const COUNTRY_HIGHLIGHT = territoryByCode("country");
const STATE_HIGHLIGHT = territoryByCode("state");

const NEUTRAL_COUNTRIES = OTHER_COUNTRIES.filter((f) => !COUNTRY_HIGHLIGHT.has(String(f.id ?? "")));
const NEUTRAL_STATES = BRAZIL_STATES.filter(
  (f) => !STATE_HIGHLIGHT.has(String(f.properties?.codarea ?? f.id ?? "")),
);
const HIGHLIGHTED_FEATURES: { territory: HighlightedTerritory; feature: GeoFeature }[] = [
  ...BRAZIL_STATES.flatMap((f) => {
    const t = STATE_HIGHLIGHT.get(String(f.properties?.codarea ?? f.id ?? ""));
    return t ? [{ territory: t, feature: f }] : [];
  }),
  ...OTHER_COUNTRIES.flatMap((f) => {
    const t = COUNTRY_HIGHLIGHT.get(String(f.id ?? ""));
    return t ? [{ territory: t, feature: f }] : [];
  }),
];

const GRATICULE = geoGraticule10();
const SPHERE = { type: "Sphere" } as const;

/** Posicionamento do rótulo em relação ao ponto (estados vizinhos saem para lados diferentes) */
const PLACEMENT_CLASSES: Record<GlobeMarker["placement"], string> = {
  top: "bottom-2.5 left-0 -translate-x-1/2",
  bottom: "top-2.5 left-0 -translate-x-1/2",
  left: "right-2.5 top-0 -translate-y-1/2",
  right: "left-2.5 top-0 -translate-y-1/2",
};

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const shortestDegDiff = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;

/** Cosseno do ângulo entre o ponto e o centro visível do globo (> 0 = hemisfério frontal) */
function frontFacing(center: [number, number], rotation: [number, number]): number {
  const lngDiff = ((center[0] + rotation[0]) * Math.PI) / 180;
  const lat1 = (center[1] * Math.PI) / 180;
  const lat2 = (-rotation[1] * Math.PI) / 180;
  return (
    Math.sin(lat1) * Math.sin(lat2) + Math.cos(lat1) * Math.cos(lat2) * Math.cos(lngDiff)
  );
}

export interface GlobePulseProps {
  className?: string;
}

/**
 * Globo interativo estático: Brasil, EUA e Portugal já marcados na primeira visualização.
 * O canvas só é redesenhado quando algo muda (arraste, zoom, tema, resize) — custo zero
 * durante o scroll da página. Pulsos e rótulos são elementos DOM com animação CSS (compositor).
 */
export function GlobePulse({ className = "" }: GlobePulseProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isDarkRef = useRef(isDark);
  const sizeRef = useRef(0);
  const dprRef = useRef(1);

  const rotationRef = useRef<[number, number]>([...GLOBE_INITIAL_VIEW.rotation]);
  const zoomRef = useRef(GLOBE_INITIAL_VIEW.zoom);
  const targetZoomRef = useRef(GLOBE_INITIAL_VIEW.zoom);
  const targetRotationRef = useRef<[number, number] | null>(null);
  const velocityRef = useRef({ lambda: 0, phi: 0 });

  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ dist: number; zoom: number } | null>(null);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const stepRef = useRef<(now: number) => void>(() => {});

  /* ==================== Desenho (somente sob demanda) ==================== */
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const size = sizeRef.current;
    if (!canvas || !ctx || size <= 0) return;

    const dark = isDarkRef.current;
    const dpr = dprRef.current;
    const rotation = rotationRef.current;
    const baseRadius = size * 0.455;
    const scale = baseRadius * zoomRef.current;
    const rimRadius = Math.min(scale, baseRadius * 1.035);
    const c = size / 2;

    const projection = geoOrthographic()
      .scale(scale)
      .translate([c, c])
      .rotate([rotation[0], rotation[1], 0])
      .clipAngle(90);
    const path = geoPath(projection, ctx);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    // Halo atmosférico
    const halo = ctx.createRadialGradient(c, c, rimRadius * 0.82, c, c, rimRadius * 1.1);
    halo.addColorStop(0, dark ? "rgba(108, 43, 255, 0.22)" : "rgba(108, 43, 255, 0.1)");
    halo.addColorStop(1, "rgba(108, 43, 255, 0)");
    ctx.beginPath();
    ctx.arc(c, c, rimRadius * 1.1, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(c, c, rimRadius, 0, Math.PI * 2);
    ctx.clip();

    // Oceano
    const ocean = ctx.createRadialGradient(
      c - rimRadius * 0.32,
      c - rimRadius * 0.34,
      rimRadius * 0.08,
      c,
      c,
      rimRadius * 1.05,
    );
    if (dark) {
      ocean.addColorStop(0, "#1B1A26");
      ocean.addColorStop(0.58, "#101017");
      ocean.addColorStop(1, "#08080D");
    } else {
      ocean.addColorStop(0, "#FFFFFF");
      ocean.addColorStop(0.62, "#F4F3F9");
      ocean.addColorStop(1, "#E5E2F1");
    }
    ctx.fillStyle = ocean;
    ctx.fillRect(c - rimRadius, c - rimRadius, rimRadius * 2, rimRadius * 2);

    // Grade
    ctx.beginPath();
    path(GRATICULE);
    ctx.strokeStyle = dark ? "rgba(217, 199, 255, 0.055)" : "rgba(8, 8, 10, 0.045)";
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.lineJoin = "round";
    ctx.lineWidth = 0.65;

    // Países neutros (um único path em lote: muito mais barato)
    ctx.beginPath();
    for (const country of NEUTRAL_COUNTRIES) path(country);
    ctx.fillStyle = dark ? "#1C1C25" : "#E7E6EE";
    ctx.fill();
    ctx.strokeStyle = dark ? "rgba(247, 247, 245, 0.16)" : "rgba(8, 8, 10, 0.16)";
    ctx.stroke();

    // Estados neutros do Brasil
    ctx.beginPath();
    for (const state of NEUTRAL_STATES) path(state);
    ctx.fillStyle = dark ? "#22212E" : "#E2E0EC";
    ctx.fill();
    ctx.strokeStyle = dark ? "rgba(247, 247, 245, 0.24)" : "rgba(8, 8, 10, 0.24)";
    ctx.stroke();

    // Territórios onde a Elevato chegou
    for (const { territory, feature: geo } of HIGHLIGHTED_FEATURES) {
      ctx.beginPath();
      path(geo);
      ctx.fillStyle = dark ? territory.fillDark : territory.fillLight;
      ctx.fill();
      ctx.strokeStyle = dark ? "rgba(243, 232, 255, 0.88)" : "#FFFFFF";
      ctx.lineWidth = 0.95;
      ctx.stroke();
    }

    // Brilho especular
    const sheen = ctx.createRadialGradient(
      c - rimRadius * 0.36,
      c - rimRadius * 0.38,
      rimRadius * 0.04,
      c - rimRadius * 0.18,
      c - rimRadius * 0.18,
      rimRadius * 0.85,
    );
    sheen.addColorStop(0, dark ? "rgba(217, 199, 255, 0.09)" : "rgba(255, 255, 255, 0.42)");
    sheen.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.beginPath();
    path(SPHERE);
    ctx.fillStyle = sheen;
    ctx.fill();
    ctx.restore();

    // Borda da esfera
    ctx.beginPath();
    ctx.arc(c, c, rimRadius, 0, Math.PI * 2);
    ctx.strokeStyle = dark ? "rgba(138, 63, 252, 0.36)" : "rgba(108, 43, 255, 0.24)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Marcadores DOM (transform + opacity apenas)
    GLOBE_MARKERS.forEach((marker, i) => {
      const el = markerRefs.current[i];
      if (!el) return;
      const projected = projection(marker.center);
      const facing = frontFacing(marker.center, rotation);
      if (!projected || facing < 0.05 || Math.hypot(projected[0] - c, projected[1] - c) > rimRadius - 2) {
        el.style.opacity = "0";
        el.style.visibility = "hidden";
        return;
      }
      el.style.visibility = "visible";
      el.style.opacity = String(clamp((facing - 0.05) / 0.2, 0, 1));
      el.style.transform = `translate3d(${projected[0].toFixed(1)}px, ${projected[1].toFixed(1)}px, 0)`;
    });
  }, []);

  /* ==================== Loop de animação (só enquanto há movimento) ==================== */
  const step = useCallback((now: number) => {
    rafRef.current = null;
    const dt = lastFrameRef.current !== null ? Math.min(0.05, (now - lastFrameRef.current) / 1000) : 1 / 60;
    lastFrameRef.current = now;
    const ease = 1 - Math.pow(1 - 0.14, dt * 60);
    let moving = false;

    const rotation = rotationRef.current;
    const target = targetRotationRef.current;
    if (target) {
      const dl = shortestDegDiff(rotation[0], target[0]);
      const dp = target[1] - rotation[1];
      rotation[0] += dl * ease;
      rotation[1] += dp * ease;
      if (Math.abs(dl) < 0.02 && Math.abs(dp) < 0.02) {
        rotation[0] += dl;
        rotation[1] += dp;
        targetRotationRef.current = null;
      } else {
        moving = true;
      }
    } else if (pointersRef.current.size === 0) {
      const vel = velocityRef.current;
      if (Math.abs(vel.lambda) > 0.01 || Math.abs(vel.phi) > 0.01) {
        rotation[0] += vel.lambda;
        rotation[1] = clamp(rotation[1] + vel.phi, -PHI_LIMIT, PHI_LIMIT);
        const decay = Math.pow(0.92, dt * 60);
        vel.lambda *= decay;
        vel.phi *= decay;
        moving = true;
      }
    }

    const dz = targetZoomRef.current - zoomRef.current;
    if (Math.abs(dz) > 0.001) {
      zoomRef.current += dz * ease;
      moving = true;
    } else {
      zoomRef.current = targetZoomRef.current;
    }

    draw();

    if (moving) {
      rafRef.current = window.requestAnimationFrame((t) => stepRef.current(t));
    } else {
      lastFrameRef.current = null;
    }
  }, [draw]);

  const requestFrame = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame((t) => stepRef.current(t));
    }
  }, []);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  // Troca de tema: redesenho síncrono (compatível com View Transitions + flushSync)
  useLayoutEffect(() => {
    isDarkRef.current = isDark;
    draw();
  }, [isDark, draw]);

  /* ==================== Resize + zoom por pinça no trackpad (ctrl + wheel) ==================== */
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const syncSize = (width: number) => {
      if (width <= 0) return;
      sizeRef.current = width;
      dprRef.current = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dprRef.current);
      canvas.height = Math.round(width * dprRef.current);
      draw();
    };

    const resizeObserver = new ResizeObserver((entries) => {
      syncSize(Math.round(entries[0]?.contentRect.width ?? root.offsetWidth));
    });
    resizeObserver.observe(root);
    syncSize(Math.round(root.offsetWidth));

    // Rolagem normal continua rolando a página; apenas ctrl/⌘ + roda (ou pinça no trackpad) aplica zoom
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      targetRotationRef.current = null;
      targetZoomRef.current = clamp(
        targetZoomRef.current * Math.exp(-e.deltaY * 0.01),
        GLOBE_ZOOM_LIMITS.min,
        GLOBE_ZOOM_LIMITS.max,
      );
      requestFrame();
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener("wheel", onWheel);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [draw, requestFrame]);

  /* ==================== Interação: arrastar e pinçar ==================== */
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    velocityRef.current = { lambda: 0, phi: 0 };
    targetRotationRef.current = null;

    if (pointersRef.current.size === 2) {
      const [a, b] = [...pointersRef.current.values()];
      pinchRef.current = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, zoom: targetZoomRef.current };
    }
    e.currentTarget.style.cursor = "grabbing";
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const prev = pointersRef.current.get(e.pointerId);
      if (!prev) return;
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size >= 2 && pinchRef.current) {
        const [a, b] = [...pointersRef.current.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        targetZoomRef.current = clamp(
          pinchRef.current.zoom * (dist / pinchRef.current.dist),
          GLOBE_ZOOM_LIMITS.min,
          GLOBE_ZOOM_LIMITS.max,
        );
        requestFrame();
        return;
      }

      const sensitivity = 0.3 / Math.sqrt(zoomRef.current);
      const dLambda = (e.clientX - prev.x) * sensitivity;
      const dPhi = -(e.clientY - prev.y) * sensitivity;
      const rotation = rotationRef.current;
      rotation[0] += dLambda;
      rotation[1] = clamp(rotation[1] + dPhi, -PHI_LIMIT, PHI_LIMIT);
      velocityRef.current = { lambda: dLambda * 0.85, phi: dPhi * 0.85 };
      requestFrame();
    },
    [requestFrame],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      pointersRef.current.delete(e.pointerId);
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        // ignora
      }
      if (pointersRef.current.size < 2) pinchRef.current = null;
      if (pointersRef.current.size === 0) e.currentTarget.style.cursor = "";
      requestFrame();
    },
    [requestFrame],
  );

  /* ==================== Controles ==================== */
  const zoomBy = useCallback(
    (factor: number) => {
      targetZoomRef.current = clamp(
        targetZoomRef.current * factor,
        GLOBE_ZOOM_LIMITS.min,
        GLOBE_ZOOM_LIMITS.max,
      );
      requestFrame();
    },
    [requestFrame],
  );

  const flyTo = useCallback(
    (rotation: [number, number], zoom: number) => {
      velocityRef.current = { lambda: 0, phi: 0 };
      targetRotationRef.current = [rotation[0], rotation[1]];
      targetZoomRef.current = zoom;
      requestFrame();
    },
    [requestFrame],
  );

  const focusMarker = useCallback(
    (marker: GlobeMarker) => flyTo(marker.focusRotation, marker.focusZoom),
    [flyTo],
  );

  const controlClass =
    "liquid-glass flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-primary transition-colors duration-200 hover:border-brand/55 hover:text-brand dark:hover:text-brand-lilac sm:h-10 sm:w-10";

  return (
    <div className="flex w-full flex-col items-center">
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
          aria-label="Globo interativo destacando Brasil (Espírito Santo, Rio de Janeiro e Minas Gerais), Estados Unidos e Portugal"
          className="h-full w-full cursor-grab rounded-full"
          style={{ touchAction: "pan-y" }}
        />

        {/* Marcadores fixos: ponto pulsante (CSS) + rótulo clicável */}
        {GLOBE_MARKERS.map((marker, i) => (
          <div
            key={marker.id}
            ref={(el) => {
              markerRefs.current[i] = el;
            }}
            className="pointer-events-none absolute left-0 top-0 z-10 transition-opacity duration-200"
            style={{ opacity: 0, visibility: "hidden" }}
          >
            <span
              aria-hidden="true"
              className="absolute -left-1 -top-1 block h-2 w-2"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-brand/60 motion-reduce:hidden dark:bg-brand-lilac/60" />
              <span className="absolute inset-0 rounded-full border-[1.5px] border-white bg-brand shadow-[0_0_10px_rgba(108,43,255,0.7)] dark:bg-brand-lilac" />
            </span>
            <button
              type="button"
              onClick={() => focusMarker(marker)}
              aria-label={`Aproximar em ${marker.name}${marker.detail ? ` (${marker.detail})` : ""}`}
              className={`pointer-events-auto absolute flex cursor-pointer flex-col items-center whitespace-nowrap rounded-full border border-brand/25 bg-white/95 px-2.5 py-0.5 text-center font-sans shadow-[0_4px_14px_rgba(23,23,28,0.14)] transition-colors duration-200 hover:border-brand/60 sm:px-3 sm:py-1 dark:border-brand-lilac/30 dark:bg-[#121119]/92 dark:shadow-[0_4px_14px_rgba(0,0,0,0.5)] dark:hover:border-brand-lilac/70 ${PLACEMENT_CLASSES[marker.placement]}`}
            >
              <span className="text-[0.75rem] font-semibold leading-tight text-[#08080A] sm:text-[0.8125rem] dark:text-[#F7F7F5]">
                {marker.name}
              </span>
              {marker.detail ? (
                <span className="text-[0.625rem] font-medium leading-tight tracking-[0.06em] text-brand sm:text-[0.6875rem] dark:text-brand-lilac">
                  {marker.detail}
                </span>
              ) : null}
            </button>
          </div>
        ))}
      </div>

      {/* Controles de zoom e recentralizar posicionados abaixo do globo */}
      <div className="mt-3.5 flex items-center justify-center gap-2 sm:mt-4">
        <button
          type="button"
          onClick={() => zoomBy(1.5)}
          aria-label="Aproximar"
          title="Aproximar"
          className={controlClass}
        >
          <FiPlus aria-hidden="true" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => zoomBy(1 / 1.5)}
          aria-label="Afastar"
          title="Afastar"
          className={controlClass}
        >
          <FiMinus aria-hidden="true" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => flyTo(GLOBE_INITIAL_VIEW.rotation, GLOBE_INITIAL_VIEW.zoom)}
          aria-label="Voltar à visão inicial"
          title="Voltar à visão inicial"
          className={controlClass}
        >
          <FiRotateCcw aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
