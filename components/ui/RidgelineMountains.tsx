"use client";

import * as React from "react";
import { useTheme } from "@/components/theme/ThemeProvider";

export interface RidgelineMountainsProps {
  /** Semente determinística para geração das cordilheiras. */
  seed?: number;
  /** Quantidade de camadas de montanhas (2–9). Padrão: 6. */
  ridges?: number;
  /** Tamanho de cada pixel de dither em px CSS. Padrão: 2. */
  pixel?: number;
  /** Densidade da névoa em movimento (0–1). Padrão: 0.78. */
  mist?: number;
  /** Velocidade da névoa. 0 mantém estática. Padrão: 0.9. */
  drift?: number;
  /** Raio em px CSS da abertura da névoa ao redor do ponteiro. Padrão: 150. */
  radius?: number;
  /** Parallax e interação do ponteiro com a névoa. Padrão: true. */
  interactive?: boolean;
  /** Quando true, renderiza apenas a silhueta SVG estática sem executar o canvas/JS. */
  staticOnly?: boolean;
  /** Classes extras para o container raiz. */
  className?: string;
}

const ELEVATO_TONES = {
  light: [
    "#F7F7F5", // Canvas Light (--bg-canvas)
    "#ECEAF4",
    "#DDD6F3",
    "#C4B0FA",
    "#966CF9",
    "#6C2BFF", // Roxo Elevato
    "#2B175E",
  ],
  dark: [
    "#08080A", // Canvas Dark (--bg-canvas)
    "#121118",
    "#1C172B",
    "#2C1E4D",
    "#49258C",
    "#6C2BFF", // Roxo Elevato
    "#9E5CFF",
  ],
} as const;

function rdfHex(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m) return [128, 128, 128];
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function rdfPack(rgb: [number, number, number]): number {
  return ((255 << 24) | (rgb[2] << 16) | (rgb[1] << 8) | rgb[0]) >>> 0;
}

const RDF_BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

function rdfDither(tone: number, n: number, b: number): number {
  const t = tone < 0 ? 0 : tone > 1 ? 1 : tone;
  const v = Math.floor(t * (n - 1) + b);
  return v > n - 1 ? n - 1 : v;
}

function rdfHash(x: number, y: number, seed: number): number {
  let h =
    Math.imul(x | 0, 374761393) +
    Math.imul(y | 0, 668265263) +
    Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function rdfNoise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = rdfHash(xi, yi, seed);
  const b = rdfHash(xi + 1, yi, seed);
  const c = rdfHash(xi, yi + 1, seed);
  const d = rdfHash(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function rdfFbm(x: number, y: number, seed: number, octaves: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += rdfNoise(x, y, seed + o * 31) * amp;
    norm += amp;
    x *= 2.03;
    y *= 2.03;
    amp *= 0.5;
  }
  return norm > 0 ? sum / norm : 0;
}

function rdfSmooth(e0: number, e1: number, x: number): number {
  const t =
    e1 === e0
      ? x < e0
        ? 0
        : 1
      : Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function rdfRidgeline(
  cols: number,
  rows: number,
  i: number,
  layers: number,
  seed: number,
  margin: number,
): Float32Array {
  const k = layers > 1 ? i / (layers - 1) : 1;
  const n = cols + margin * 2;
  const out = new Float32Array(n);
  const base = rows * (0.36 + 0.64 * Math.pow(k, 1.38));
  const amp = rows * (0.21 + 0.24 * k);
  const freq = 6 - 3.8 * k;
  const flankL = rows * 0.48 * k * k * k * (0.55 + 0.6 * rdfHash(i, 11, seed));
  const flankR = rows * 0.48 * k * k * k * (0.55 + 0.6 * rdfHash(i, 13, seed));
  const ceil = rows * 0.16;
  const tilt = (rdfHash(i, 7, seed) - 0.5) * rows * 0.32 * (0.4 + k);
  const s = (seed | 0) * 13 + i * 101;

  for (let x = 0; x < n; x++) {
    const u = (x - margin) / cols;
    const r1 = 1 - Math.abs(rdfNoise(u * freq + i * 3.7, 0.5, s) * 2 - 1);
    const r2 = 1 - Math.abs(rdfNoise(u * freq * 2.3, 3.5, s + 1) * 2 - 1);
    const f = rdfFbm(u * freq * 4.1, 9.5, s + 2, 3);
    const h = r1 * r1 * 0.62 + r2 * 0.24 + f * 0.14;
    const e = Math.min(1.2, Math.abs(u * 2 - 1));
    const y =
      base -
      h * amp +
      tilt * (u - 0.5) * 2 -
      (u < 0.5 ? flankL : flankR) * e * e * Math.sqrt(e);
    out[x] = y < ceil ? ceil - (ceil - y) * 0.25 : y;
  }
  return out;
}

const STATIC_RIDGE_CLASSES = [
  "fill-[#ECEAF4]/70 dark:fill-[#121118]/75",
  "fill-[#DDD6F3]/75 dark:fill-[#1C172B]/80",
  "fill-[#C4B0FA]/75 dark:fill-[#2C1E4D]/82",
  "fill-[#966CF9]/72 dark:fill-[#49258C]/82",
  "fill-[#6C2BFF]/68 dark:fill-[#6C2BFF]/72",
  "fill-[#2B175E]/65 dark:fill-[#9E5CFF]/52",
] as const;

function buildStaticRidgePaths(layers: number, seed: number): Array<{
  d: string;
  className: string;
}> {
  const cols = 120;
  const rows = 60;
  const ceil = rows * 0.16;
  const out: Array<{ d: string; className: string }> = [];

  for (let i = 0; i < layers; i++) {
    const ridge = rdfRidgeline(cols, rows, i, layers, seed, 0);
    let d = `M0,${rows}`;
    for (let x = 0; x < cols; x++) {
      let y = ridge[x];
      if (y < ceil) y = ceil - (ceil - y) * 0.2;
      d += ` L${x},${y.toFixed(1)}`;
    }
    d += ` L${cols},${rows} Z`;

    const colorIdx = Math.min(
      STATIC_RIDGE_CLASSES.length - 1,
      Math.round((i / Math.max(1, layers - 1)) * (STATIC_RIDGE_CLASSES.length - 1)),
    );
    out.push({ d, className: STATIC_RIDGE_CLASSES[colorIdx] });
  }

  return out;
}

export function RidgelineMountains({
  seed = 17,
  ridges = 6,
  pixel = 2,
  mist = 0.78,
  drift = 0.9,
  radius = 150,
  interactive = true,
  staticOnly = false,
  className = "",
}: RidgelineMountainsProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted ? theme === "dark" : false;

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  const optsRef = React.useRef({ mist, drift, radius, interactive });
  const wakeRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    optsRef.current = { mist, drift, radius, interactive };
    wakeRef.current?.();
  }, [mist, drift, radius, interactive]);

  const tones = isDark ? ELEVATO_TONES.dark : ELEVATO_TONES.light;
  const layers = Math.max(2, Math.min(9, Math.round(ridges)));
  const staticRidges = React.useMemo(
    () => buildStaticRidgePaths(layers, seed),
    [layers, seed],
  );

  React.useLayoutEffect(() => {
    if (staticOnly) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pal = new Uint32Array(tones.map((t) => rdfPack(rdfHex(t))));
    const nTones = pal.length;

    let p = 2;
    let cols = 1;
    let rows = 1;
    let margin = 2;
    let img: ImageData | null = null;
    let buf = new Uint32Array(0);
    let tops: Float32Array[] = [];
    let pools: Float32Array[] = [];
    let colTop = new Float32Array(0);
    let colSlope = new Float32Array(0);
    let colPool = new Float32Array(0);
    let baseTone = new Float32Array(0);
    let baseMk = new Float32Array(0);
    let baseHasMountain = new Uint8Array(0);
    let rowFade = new Float32Array(0);
    let fog = new Float32Array(0);
    let fw = 1;
    let fh = 1;
    let ceil = 0;
    let fadeTo = 1;
    let cachedShiftKey = "";

    const kArr = new Float32Array(layers);
    const toneBaseArr = new Float32Array(layers);
    const fogDepthArr = new Float32Array(layers);
    const shifts = new Int32Array(layers);

    for (let i = 0; i < layers; i++) {
      kArr[i] = layers > 1 ? i / (layers - 1) : 1;
      toneBaseArr[i] = 0.16 + 0.76 * Math.pow(kArr[i], 1.55);
    }

    let raf = 0;
    let visible = true;
    let awake = true;
    let lastDraw = 0;
    let lastTick = performance.now();

    let tx = 0;
    let ty = 0;
    let ex = 0;
    let ey = 0;
    let inside = false;
    let clear = 0;
    let pt = 0;
    let pe = 0;
    let windV = 0;
    let windX = 0;
    let fogDrift = 0;
    let liveDrift = reduced ? 0 : Math.max(0, optsRef.current.drift);

    const rebuildBaseGeometry = () => {
      for (let i = 0; i < layers; i++) {
        const shift = shifts[i];
        const t = tops[i];
        const last = t.length - 1;
        const fd = fogDepthArr[i];
        const pool = pools[i];
        const layerOff = i * cols;
        for (let x = 0; x < cols; x++) {
          const at = x + margin + shift;
          colTop[layerOff + x] = t[at];
          colSlope[layerOff + x] =
            t[Math.min(last, at + 2)] - t[Math.max(0, at - 2)];
          colPool[layerOff + x] = fd * pool[at];
        }
      }

      for (let y = 0; y < rows; y++) {
        const rowOff = y * cols;
        const skyTone = 0.05 * rdfSmooth(rows * 0.15, rows * 0.6, y);
        for (let x = 0; x < cols; x++) {
          let L = -1;
          for (let i = layers - 1; i >= 0; i--) {
            if (y >= colTop[i * cols + x]) {
              L = i;
              break;
            }
          }

          const idx = rowOff + x;
          if (L >= 0) {
            const kk = kArr[L];
            const layerCol = L * cols + x;
            const topY = colTop[layerCol];
            const d = y - topY;
            const depth = colPool[layerCol];
            const crest = 1 - rdfSmooth(0, depth, d) * (0.88 - 0.45 * kk);
            let tone = toneBaseArr[L] * crest;
            const sl = colSlope[layerCol] * 0.06;
            tone +=
              (sl < -0.2 ? -0.2 : sl > 0.2 ? 0.2 : sl) *
              (1 - rdfSmooth(0, depth * 0.5, d));
            tone +=
              (rdfHash(x + Math.round(topY * 7), d | 0, L) - 0.5) * 0.07 * kk;
            baseTone[idx] = tone > 0.93 ? 0.93 : tone < 0 ? 0 : tone;
            baseMk[idx] = 0.95 - 0.5 * kk;
            baseHasMountain[idx] = 1;
          } else {
            baseTone[idx] = skyTone;
            baseMk[idx] = 0.3;
            baseHasMountain[idx] = 0;
          }
        }
      }
    };

    const layout = () => {
      const rect = container.getBoundingClientRect();
      p = Math.max(1, Math.round(pixel));
      cols = Math.max(8, Math.ceil(rect.width / p));
      rows = Math.max(8, Math.ceil(rect.height / p));
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * p}px`;
      canvas.style.height = `${rows * p}px`;
      img = ctx.createImageData(cols, rows);
      buf = new Uint32Array(img.data.buffer);
      margin = Math.ceil(cols * 0.045) + 3;
      ceil = Math.max(rows * 0.16, 72 / p);
      fadeTo = Math.max(rows * 0.28, 110 / p);

      for (let i = 0; i < layers; i++) {
        fogDepthArr[i] = rows * (0.08 + 0.42 * kArr[i]);
      }

      tops = [];
      pools = [];
      for (let i = 0; i < layers; i++) {
        const t = rdfRidgeline(cols, rows, i, layers, seed, margin);
        for (let x = 0; x < t.length; x++) {
          if (t[x] < ceil) t[x] = ceil - (ceil - t[x]) * 0.2;
        }
        const pool = new Float32Array(t.length);
        for (let x = 0; x < t.length; x++) {
          pool[x] =
            0.45 + 1.1 * rdfFbm(((x - margin) / cols) * 4, i * 5.3, seed + 9, 2);
        }
        tops.push(t);
        pools.push(pool);
      }

      colTop = new Float32Array(layers * cols);
      colSlope = new Float32Array(layers * cols);
      colPool = new Float32Array(layers * cols);
      baseTone = new Float32Array(cols * rows);
      baseMk = new Float32Array(cols * rows);
      baseHasMountain = new Uint8Array(cols * rows);
      rowFade = new Float32Array(rows);
      for (let y = 0; y < rows; y++) {
        rowFade[y] = rdfSmooth(0, fadeTo, y);
      }

      fw = (cols >> 2) + 2;
      fh = (rows >> 2) + 2;
      fog = new Float32Array(fw * fh);
      cachedShiftKey = "";
      awake = true;
    };

    const draw = (now: number) => {
      if (!img) return;
      const o = optsRef.current;
      const dt = Math.min(64, now - lastTick);
      lastTick = now;
      const live = o.interactive && !reduced;

      const ease = 1 - Math.pow(0.82, dt / 16.7);
      const slow = 1 - Math.pow(0.93, dt / 16.7);
      ex += (tx - ex) * ease;
      ey += (ty - ey) * ease;
      clear += ((inside && live ? 1 : 0) - clear) * slow;
      pe += ((live ? pt : 0) - pe) * slow;
      windV *= Math.pow(0.965, dt / 16.7);
      windX += (windV * dt) / 1000;

      const targetDrift = reduced ? 0 : Math.max(0, o.drift);
      liveDrift += (targetDrift - liveDrift) * slow;
      fogDrift += (dt / 1000) * 0.045 * liveDrift;
      const fogT = fogDrift + windX;

      let shiftKey = "";
      for (let i = 0; i < layers; i++) {
        const s = Math.round(pe * (0.25 + kArr[i]) * 0.75 * (margin - 3));
        shifts[i] = s;
        shiftKey += i === 0 ? `${s}` : `,${s}`;
      }
      if (shiftKey !== cachedShiftKey) {
        cachedShiftKey = shiftKey;
        rebuildBaseGeometry();
      }

      const sx = 18 / cols;
      const sy = 8.8 / rows;
      for (let gy = 0; gy < fh; gy++) {
        const ny = gy * sy;
        const frow = gy * fw;
        for (let gx = 0; gx < fw; gx++) {
          const nx = gx * sx + fogT;
          const warp = rdfNoise(nx * 0.45 - fogT * 0.6, ny * 0.8, 77) * 0.6;
          const v = rdfFbm(nx + warp, ny + warp * 0.4, 31, 3);
          fog[frow + gx] = rdfSmooth(0.3, 0.74, v);
        }
      }

      const mistK = Math.max(0, Math.min(1, o.mist));
      const r = Math.max(1, o.radius / p);
      const invR2 = 1 / (r * r);
      const hasClear = clear > 0.01;

      if (!hasClear) {
        for (let y = 0; y < rows; y++) {
          const rowOff = y * cols;
          const fade = rowFade[y];
          const frow = (y >> 2) * fw;
          const by = (y & 7) * 8;
          for (let x = 0; x < cols; x++) {
            const idx = rowOff + x;
            let m = fog[frow + (x >> 2)] * mistK * baseMk[idx];
            if (m > 1) m = 1;
            const tone = (baseTone[idx] * (1 - m) + 0.09 * m) * fade;
            buf[idx] = pal[rdfDither(tone, nTones, RDF_BAYER[by + (x & 7)])];
          }
        }
      } else {
        for (let y = 0; y < rows; y++) {
          const rowOff = y * cols;
          const fade = rowFade[y];
          const frow = (y >> 2) * fw;
          const by = (y & 7) * 8;
          const dyc = (y - ey) * 1.5;
          const dyc2 = dyc * dyc;
          for (let x = 0; x < cols; x++) {
            const idx = rowOff + x;
            let tone = baseTone[idx];
            let m = fog[frow + (x >> 2)] * mistK * baseMk[idx];
            const dx = x - ex;
            const q = (dx * dx + dyc2) * invR2;
            if (q < 4) {
              const c = clear * Math.exp(-q);
              m *= 1 - c * 0.92;
              if (baseHasMountain[idx]) tone += c * 0.16;
            }
            if (tone > 0.93) tone = 0.93;
            if (m > 1) m = 1;
            tone = (tone * (1 - m) + 0.09 * m) * fade;
            buf[idx] = pal[rdfDither(tone, nTones, RDF_BAYER[by + (x & 7)])];
          }
        }
      }

      ctx.putImageData(img, 0, 0);

      const settling =
        Math.abs(tx - ex) + Math.abs(ty - ey) > 0.05 ||
        Math.abs((inside && live ? 1 : 0) - clear) > 0.005 ||
        Math.abs((live ? pt : 0) - pe) > 0.001 ||
        Math.abs(targetDrift - liveDrift) > 0.002 ||
        Math.abs(windV) > 0.002;
      awake = settling || (!reduced && targetDrift > 0);
    };

    const busy = () => {
      return (
        inside ||
        Math.abs(windV) > 0.002 ||
        Math.abs(pt - pe) > 0.001
      );
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (busy() || now - lastDraw > 32) {
        draw(now);
        lastDraw = now;
      }
      if (awake) raf = requestAnimationFrame(loop);
    };

    const wake = () => {
      awake = true;
      if (!raf && visible) {
        lastTick = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    wakeRef.current = wake;

    const hostSection = container.closest("section") ?? container;

    const onMove = (e: PointerEvent) => {
      if (!optsRef.current.interactive) return;
      const b = hostSection.getBoundingClientRect();
      pt = b.width > 0 ? ((e.clientX - b.left) / b.width) * 2 - 1 : 0;
      const s = container.getBoundingClientRect();
      const lx = (e.clientX - s.left) / p;
      const ly = (e.clientY - s.top) / p;
      const was = inside;
      inside = lx >= 0 && ly >= 0 && lx < cols && ly < rows;
      tx = lx;
      ty = ly;
      if (inside && !was) {
        ex = tx;
        ey = ty;
      }
      wake();
    };

    const onLeave = () => {
      pt = 0;
      inside = false;
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (!optsRef.current.interactive || reduced || !inside) return;
      if ((e.target as HTMLElement | null)?.closest("a,button")) return;
      windV += tx < cols / 2 ? 1.4 : -1.4;
      wake();
    };

    layout();
    draw(performance.now());
    if (awake) wake();

    hostSection.addEventListener("pointermove", onMove as EventListener);
    hostSection.addEventListener("pointerleave", onLeave);
    hostSection.addEventListener("pointerdown", onDown as EventListener);

    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now());
      if (awake) wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible && (awake || optsRef.current.drift > 0)) {
        lastTick = performance.now();
        wake();
      }
    });
    io.observe(container);

    return () => {
      wakeRef.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      hostSection.removeEventListener("pointermove", onMove as EventListener);
      hostSection.removeEventListener("pointerleave", onLeave);
      hostSection.removeEventListener("pointerdown", onDown as EventListener);
    };
  }, [seed, layers, pixel, tones, staticOnly]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`}
    >
      {/* Silhueta SVG determinística SSR: aparece em 0ms junto com a Navbar enquanto o canvas dither hidrata */}
      <svg
        viewBox="0 0 120 60"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent_0%,#000_34%,#000_100%)]"
      >
        {staticRidges.map((ridge, idx) => (
          <path key={idx} d={ridge.d} className={ridge.className} />
        ))}
      </svg>

      {!staticOnly && (
        <canvas
          ref={canvasRef}
          className="absolute bottom-0 left-0 block max-w-none [image-rendering:crisp-edges] [image-rendering:pixelated]"
        />
      )}
    </div>
  );
}
