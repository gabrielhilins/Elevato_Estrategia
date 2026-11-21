'use client';

import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

type Variant = 'linear' | 'flow' | 'conic';
type Direction = 'horizontal' | 'vertical' | 'diagonal';

const VARIANTS: Variant[] = ['linear', 'flow', 'conic'];
const ANGLES: Record<Direction, number> = { horizontal: 90, vertical: 180, diagonal: 135 };
const TAU = Math.PI * 2;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function buildGradientImage(
  list: string[],
  variant: Variant,
  angle: number,
  scale: number,
  yoyo: boolean,
  cycle: number,
  px: number,
  py: number,
  pull: number
): string {
  if (variant === 'flow') {
    const blobs = list.map((color, i) => {
      const spin = cycle * TAU;
      const rate = 0.55 + ((i * 0.618) % 1) * 0.5;
      let x = 50 + 44 * Math.sin(spin * rate + i * 2.1);
      let y = 50 + 40 * Math.sin(spin * (rate * 0.83 + 0.21) + i * 1.3);
      if (i === 0) {
        x += (px * 100 - x) * pull;
        y += (py * 100 - y) * pull;
      }
      return `radial-gradient(ellipse ${(22 + 12 * scale).toFixed(1)}% ${(60 + 30 * scale).toFixed(1)}% at ${x.toFixed(2)}% ${y.toFixed(2)}%, ${color} 0%, transparent 100%)`;
    });
    return `${blobs.join(', ')}, linear-gradient(${angle}deg, ${list.join(', ')})`;
  }

  if (variant === 'conic') {
    const sway = yoyo ? Math.sin(cycle * Math.PI) * 50 : cycle * 360;
    const cx = 50 + (px * 100 - 50) * pull;
    const cy = 260 + (py * 100 - 260) * pull;
    return `repeating-conic-gradient(from ${(sway - 30).toFixed(2)}deg at ${cx.toFixed(2)}% ${cy.toFixed(2)}%, ${[...list, list[0]].map((color, i) => `${color} ${((i / list.length) * 60 * (3 / scale)).toFixed(2)}deg`).join(', ')})`;
  }

  const loop = [...list, list[0]];
  const period = 100 * scale;
  let offset: number;
  if (yoyo) {
    const swing = cycle % 2;
    const t = swing < 1 ? swing : 2 - swing;
    offset = (0.5 - Math.cos(Math.PI * t) / 2) * (period - 100);
  } else {
    offset = (cycle % 1) * period;
  }
  offset += (px - 0.5) * period * 0.5 * pull;
  const stops = loop.map((color, i) => `${color} ${((i / (loop.length - 1)) * period - offset).toFixed(2)}%`);
  return `repeating-linear-gradient(${angle}deg, ${stops.join(', ')})`;
}

export interface GradientTextProps {
  children: ReactNode;
  colors?: string[];
  animationSpeed?: number;
  variant?: Variant;
  angle?: number;
  direction?: Direction;
  scale?: number;
  yoyo?: boolean;
  glow?: number;
  showBorder?: boolean;
  borderWidth?: number;
  pauseOnHover?: boolean;
  followPointer?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function GradientText({
  children,
  colors = ['#C526FF', '#8A3FFC', '#6C2BFF'],
  animationSpeed = 8,
  variant = 'linear',
  angle = 135,
  direction,
  scale = 3,
  yoyo = true,
  glow = 0,
  showBorder = false,
  borderWidth = 1.5,
  pauseOnHover = false,
  followPointer = false,
  className = '',
  style
}: GradientTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const palette = colors.length > 1 ? colors : [colors[0] ?? '#ffffff', colors[0] ?? '#ffffff'];
  const settingsRef = useRef<{
    colors: string[];
    speed: number;
    variant: Variant;
    angle: number;
    scale: number;
    yoyo: boolean;
    pauseOnHover: boolean;
    followPointer: boolean;
  }>({
    colors: palette,
    speed: Math.max(0.2, animationSpeed),
    variant: VARIANTS.includes(variant) ? variant : 'linear',
    angle: direction ? (ANGLES[direction] ?? angle) : angle,
    scale: clamp(scale, 1, 6),
    yoyo,
    pauseOnHover,
    followPointer
  });
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    settingsRef.current = {
      colors: palette,
      speed: Math.max(0.2, animationSpeed),
      variant: VARIANTS.includes(variant) ? variant : 'linear',
      angle: direction ? (ANGLES[direction] ?? angle) : angle,
      scale: clamp(scale, 1, 6),
      yoyo,
      pauseOnHover,
      followPointer
    };
    wakeRef.current?.();
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const state = { time: 0, inside: false, visible: true, x: 0.5, y: 0.5, px: 0.5, py: 0.5, vx: 0, vy: 0, pull: 0 };
    let raf = 0;
    let last = 0;
    let alive = true;

    const paint = () => {
      const s = settingsRef.current;
      if (!s) return;
      const cycle = state.time / s.speed;
      const image = buildGradientImage(
        s.colors,
        s.variant,
        s.angle,
        s.scale,
        s.yoyo,
        cycle,
        state.px,
        state.py,
        state.pull
      );
      root.style.setProperty('--gt-gradient', image);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const s = settingsRef.current;
      if (!s) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const paused = reduce || (s.pauseOnHover && state.inside);
      if (!paused) state.time += dt;
      const target = s.followPointer && state.inside ? 1 : 0;
      state.pull += (target - state.pull) * (1 - Math.exp(-dt * 6));
      const stiffness = 160;
      state.vx += ((state.x - state.px) * stiffness - state.vx * 2 * Math.sqrt(stiffness)) * dt;
      state.vy += ((state.y - state.py) * stiffness - state.vy * 2 * Math.sqrt(stiffness)) * dt;
      state.px += state.vx * dt;
      state.py += state.vy * dt;
      paint();
      const settling = Math.abs(state.pull - target) > 0.001 || Math.abs(state.vx) + Math.abs(state.vy) > 0.001;
      if (!state.visible || (paused && !settling)) return;
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (raf || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = () => {
      paint();
      wake();
    };

    const locate = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      state.x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      state.y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    };
    const onEnter = (event: PointerEvent) => {
      locate(event);
      if (!state.inside) {
        state.px = state.x;
        state.py = state.y;
      }
      state.inside = true;
      wake();
    };
    const onMove = (event: PointerEvent) => {
      locate(event);
      wake();
    };
    const onLeave = () => {
      state.inside = false;
      wake();
    };

    const observer = new IntersectionObserver(entries => {
      state.visible = entries.some(entry => entry.isIntersecting);
      if (state.visible) wake();
    });
    observer.observe(root);
    root.addEventListener('pointerenter', onEnter as unknown as EventListener);
    root.addEventListener('pointermove', onMove as unknown as EventListener);
    root.addEventListener('pointerleave', onLeave as unknown as EventListener);
    paint();
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      root.removeEventListener('pointerenter', onEnter as unknown as EventListener);
      root.removeEventListener('pointermove', onMove as unknown as EventListener);
      root.removeEventListener('pointerleave', onLeave as unknown as EventListener);
      wakeRef.current = null;
    };
  }, []);

  const resolvedVariant: Variant = VARIANTS.includes(variant) ? variant : 'linear';
  const resolvedAngle = direction ? (ANGLES[direction] ?? angle) : angle;
  const resolvedScale = clamp(scale, 1, 6);
  const initialGradient = buildGradientImage(
    palette,
    resolvedVariant,
    resolvedAngle,
    resolvedScale,
    yoyo,
    0,
    0.5,
    0.5,
    0
  );

  return (
    <span
      ref={rootRef}
      className={`relative inline-flex items-center justify-center max-w-full isolate ${showBorder ? 'px-[0.75em] py-[0.35em] rounded-full before:content-[] before:absolute before:inset-0 before:p-[var(--gt-border)] before:rounded-[inherit] before:[background-image:var(--gt-gradient)] before:[-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] before:[-webkit-mask-composite:xor] before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] before:pointer-events-none' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--gt-gradient': initialGradient,
        '--gt-border': `${borderWidth}px`,
        '--gt-glow': clamp(glow, 0, 1),
        ...style
      } as CSSProperties}
    >
      <span className="relative inline-block">
        <span className="inline-block [background-image:var(--gt-gradient)] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
          {children}
        </span>
        {glow > 0 ? (
          <span
            className="absolute inset-0 -z-10 [background-image:var(--gt-gradient)] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [filter:blur(0.3em)_saturate(1.4)] opacity-[var(--gt-glow)] pointer-events-none select-none"
            aria-hidden="true"
          >
            {children}
          </span>
        ) : null}
      </span>
    </span>
  );
}
