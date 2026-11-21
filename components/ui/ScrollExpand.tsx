"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

export interface ScrollExpandMediaItem {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface ScrollExpandProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  src?: string;
  mediaItems?: readonly ScrollExpandMediaItem[];
  activeMediaIndex?: number;
  onExpandedChange?: (expanded: boolean) => void;
  mediaType?: "image" | "video";
  poster?: string;
  alt?: string;
  objectPosition?: string;
  title?: ReactNode;
  /** Bloco de cabeçalho exibido acima do card enquanto ele está recolhido */
  header?: ReactNode;
  scrollHint?: ReactNode;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  useWindowScroll?: boolean;
  enabled?: boolean;
  /** Quando fornecido, após expandir o frame entra em scroll horizontal contínuo entre estes slides */
  horizontalSlides?: readonly ReactNode[];
  /** Quando true, expande e desliza em tela cheia completa (100% largura × 100% altura da viewport) */
  fullBleed?: boolean;
  /** Largura máxima do frame expandido e dos slides horizontais em px (usado quando fullBleed é false) */
  maxFrameWidth?: number;
  /** Distância de scroll vertical (em múltiplos da altura da tela) dedicada a cada transição horizontal */
  horizontalScrollPerSlide?: number;
  /** Exibe barra de progresso sutil e contador de slides após a expansão */
  showProgress?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

interface LayoutMetrics {
  stageW: number;
  stageH: number;
  expandSpan: number;
  horizSpan: number;
  totalSpan: number;
  startTop: number;
  startRight: number;
  startBottom: number;
  startLeft: number;
  endTop: number;
  endRight: number;
  endBottom: number;
  endLeft: number;
  restCenterY: number;
  endCenterY: number;
  maxTranslateX: number;
}

export default function ScrollExpand({
  src = "",
  mediaItems,
  activeMediaIndex = 0,
  onExpandedChange,
  mediaType = "image",
  poster = "",
  alt = "",
  objectPosition = "center center",
  title = "",
  header,
  scrollHint = "",
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  horizontalSlides,
  fullBleed = true,
  maxFrameWidth = 1240,
  horizontalScrollPerSlide = 0.75,
  showProgress = false,
  children,
  className = "",
  style,
  ...rest
}: ScrollExpandProps) {
  const hasHorizontal = Boolean(horizontalSlides && horizontalSlides.length > 0);
  const slideCount = horizontalSlides?.length ?? 0;
  const hasScrollHint = Boolean(scrollHint);

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const slidesTrackRef = useRef<HTMLDivElement>(null);
  const firstSlideZoomRef = useRef<HTMLDivElement>(null);
  const headerWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const progressWrapRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lastExpandedRef = useRef<boolean>(false);
  const onExpandedChangeRef = useRef(onExpandedChange);

  useEffect(() => {
    onExpandedChangeRef.current = onExpandedChange;
  }, [onExpandedChange]);

  const metricsRef = useRef<LayoutMetrics>({
    stageW: 1280,
    stageH: 800,
    expandSpan: 800,
    horizSpan: 0,
    totalSpan: 800,
    startTop: 280,
    startRight: 300,
    startBottom: 60,
    startLeft: 300,
    endTop: 110,
    endRight: 40,
    endBottom: 60,
    endLeft: 40,
    restCenterY: 500,
    endCenterY: 420,
    maxTranslateX: 0,
  });

  const propsRef = useRef({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
    hasHorizontal,
    slideCount,
    hasScrollHint,
    fullBleed,
    maxFrameWidth,
    horizontalScrollPerSlide,
    showProgress,
  });

  useEffect(() => {
    propsRef.current = {
      startWidth,
      startHeight,
      startRadius,
      endRadius,
      mediaZoom,
      scrollDistance,
      holdDistance,
      smoothing,
      overlayScrim,
      useWindowScroll,
      enabled,
      hasHorizontal,
      slideCount,
      hasScrollHint,
      fullBleed,
      maxFrameWidth,
      horizontalScrollPerSlide,
      showProgress,
    };
  }, [
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
    hasHorizontal,
    slideCount,
    hasScrollHint,
    fullBleed,
    maxFrameWidth,
    horizontalScrollPerSlide,
    showProgress,
  ]);

  const applyProgress = useCallback((u: number) => {
    const frame = frameRef.current;
    if (!frame) return;

    const c = propsRef.current;
    const m = metricsRef.current;

    if (!c.hasHorizontal) {
      const p = clamp(u, 0, 1);
      const e = smoothstep(0, 1, p);

      const isMobile = m.stageW < 640;
      const baseStartW = isMobile ? Math.max(c.startWidth, 64) : c.startWidth;
      const baseStartH = isMobile ? Math.max(c.startHeight, 44) : c.startHeight;

      const w = baseStartW + (100 - baseStartW) * e;
      const h = baseStartH + (100 - baseStartH) * e;
      const ix = Math.max(0, (100 - w) / 2);
      const iy = Math.max(0, (100 - h) / 2);
      const r = c.startRadius + (c.endRadius - c.startRadius) * e;
      frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = `${c.overlayScrim * e}`;
      }

      if (titleRef.current) {
        const out = smoothstep(0.32, 0.82, p);
        titleRef.current.style.opacity = `${1 - out}`;
        titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
      }

      if (hintRef.current) {
        const gone = smoothstep(0, 0.12, p);
        hintRef.current.style.opacity = `${1 - gone}`;
        hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
      }

      if (overlayRef.current) {
        const inn = smoothstep(0.65, 1, p);
        overlayRef.current.style.opacity = `${inn}`;
        overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - inn)}px, 0)`;
        const expanded = inn > 0.5;
        overlayRef.current.style.pointerEvents = expanded ? "auto" : "none";
        if (expanded !== lastExpandedRef.current) {
          lastExpandedRef.current = expanded;
          onExpandedChangeRef.current?.(expanded);
        }
      }
      return;
    }

    // Modo Expand -> Scroll Horizontal
    const uPx = clamp(u, 0, 1) * m.totalSpan;
    const expandP = clamp(uPx / Math.max(1, m.expandSpan), 0, 1);
    const horizP =
      m.horizSpan > 0 ? clamp((uPx - m.expandSpan) / m.horizSpan, 0, 1) : 0;

    const e = smoothstep(0, 1, expandP);

    if (horizP <= 0.0005 && expandP < 0.9995) {
      const top = lerp(m.startTop, m.endTop, e);
      const right = lerp(m.startRight, m.endRight, e);
      const bottom = lerp(m.startBottom, m.endBottom, e);
      const left = lerp(m.startLeft, m.endLeft, e);
      const radius = lerp(c.startRadius, c.endRadius, e);
      frame.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;
    } else if (c.fullBleed || horizP >= 0.06) {
      frame.style.clipPath = "none";
    } else {
      const openX = smoothstep(0, 0.06, horizP);
      const sideL = m.endLeft * (1 - openX);
      const sideR = m.endRight * (1 - openX);
      const radius = c.endRadius * (1 - openX);
      frame.style.clipPath = `inset(${m.endTop}px ${sideR}px ${m.endBottom}px ${sideL}px round ${radius}px)`;
    }

    if (slidesTrackRef.current) {
      const shiftY = (m.restCenterY - m.endCenterY) * (1 - e);
      const shiftX = -m.maxTranslateX * horizP;
      slidesTrackRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0)`;
    }

    if (firstSlideZoomRef.current) {
      const zoom = lerp(c.mediaZoom, 1, e);
      firstSlideZoomRef.current.style.transform = `scale(${zoom})`;
    }

    if (headerWrapRef.current) {
      const out = smoothstep(0.06, 0.68, expandP);
      headerWrapRef.current.style.opacity = `${1 - out}`;
      headerWrapRef.current.style.transform = `translate3d(0, ${-34 * out}px, 0) scale(${1 - 0.02 * out})`;
      headerWrapRef.current.style.pointerEvents = out > 0.5 ? "none" : "auto";
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.14, expandP);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (progressWrapRef.current) {
      const progIn = smoothstep(0.75, 1, expandP);
      progressWrapRef.current.style.opacity = `${progIn}`;
      progressWrapRef.current.style.transform = `translate3d(0, ${10 * (1 - progIn)}px, 0)`;
    }

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${horizP})`;
    }

    if (counterRef.current && c.slideCount > 0) {
      const activeIdx = Math.min(
        c.slideCount,
        Math.max(1, Math.round(horizP * (c.slideCount - 1)) + 1),
      );
      const formatted = `${String(activeIdx).padStart(2, "0")} / ${String(c.slideCount).padStart(2, "0")}`;
      if (counterRef.current.textContent !== formatted) {
        counterRef.current.textContent = formatted;
      }
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion && propsRef.current.hasHorizontal) {
      return;
    }

    let raf = 0;
    let current = 0;
    let target = 0;
    let running = false;

    let lastMeasuredW = 0;
    let lastMeasuredH = 0;

    const measure = (force = false) => {
      const c = propsRef.current;
      const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const stageH = c.useWindowScroll
        ? isCoarsePointer
          ? stage.clientHeight || window.innerHeight
          : window.innerHeight
        : root.clientHeight;
      const stageW = stage.clientWidth || root.clientWidth || window.innerWidth;
      if (stageH <= 0 || stageW <= 0) return;

      // Evita recalcular a altura da pista por micro-variações da barra de endereço no mobile
      if (
        !force &&
        lastMeasuredW === stageW &&
        Math.abs(stageH - lastMeasuredH) < 120
      ) {
        return;
      }

      lastMeasuredW = stageW;
      lastMeasuredH = stageH;

      if (!isCoarsePointer) {
        stage.style.height = `${stageH}px`;
      } else {
        stage.style.height = "";
      }
      stage.style.setProperty(
        "--se-title-size",
        `${clamp(stageW * 0.075, 20, 84)}px`,
      );
      stage.style.setProperty("--se-end-radius", `${c.endRadius}px`);

      const expandSpan = stageH * Math.max(0.01, c.scrollDistance);
      const horizMult =
        c.hasHorizontal && c.slideCount > 1
          ? (c.slideCount - 1) * Math.max(0.25, c.horizontalScrollPerSlide)
          : 0;
      const horizSpan = stageH * horizMult;
      const holdSpan = stageH * Math.max(0, c.holdDistance);
      const totalSpan = expandSpan + horizSpan;

      track.style.height = `${stageH + totalSpan + holdSpan}px`;

      if (c.hasHorizontal) {
        const navSafeTop = stageW < 1024 ? 82 : 96;

        let expandedW = stageW;
        let expandedH = stageH;
        let endLeft = 0;
        let endRight = 0;
        let endTop = 0;
        let endBottom = 0;

        if (!c.fullBleed) {
          const padX = stageW < 640 ? 12 : stageW < 1024 ? 24 : 32;
          expandedW = Math.min(c.maxFrameWidth, Math.max(260, stageW - padX * 2));
          const bottomSafe = c.showProgress ? 60 : 36;
          const availExpandedH = Math.max(220, stageH - navSafeTop - bottomSafe);
          expandedH =
            stageW < 640
              ? clamp(expandedW * 0.72, 240, Math.min(availExpandedH - 12, 420))
              : clamp(expandedW * 0.48, 320, Math.min(availExpandedH - 16, 580));
          endLeft = Math.max(0, (stageW - expandedW) / 2);
          endRight = endLeft;
          endTop = navSafeTop + Math.max(0, (availExpandedH - expandedH) / 2);
          endBottom = Math.max(0, stageH - endTop - expandedH);
        }

        // Posição recolhida (menor) abaixo do cabeçalho "SOBRE NÓS" + texto de apoio
        const headerEl = headerWrapRef.current;
        const headerBottom = headerEl
          ? headerEl.offsetTop + headerEl.offsetHeight
          : navSafeTop;
        const restGap = stageW < 640 ? 22 : 34;
        const hintSafe = c.hasScrollHint ? 54 : 28;
        const availRestH = Math.max(
          130,
          stageH - (headerBottom + restGap) - hintSafe,
        );

        const restW =
          stageW < 640
            ? stageW * 0.64
            : Math.min(stageW * (c.startWidth / 100), 520);
        const restH = Math.min(availRestH, Math.max(150, restW * 0.6));

        const startTop = Math.min(
          headerBottom + restGap + Math.max(0, (availRestH - restH) / 2),
          Math.max(headerBottom + 10, stageH - restH - hintSafe),
        );
        const startBottom = Math.max(0, stageH - startTop - restH);
        const startLeft = Math.max(0, (stageW - restW) / 2);
        const startRight = startLeft;

        stage.style.setProperty("--se-slide-w", `${expandedW}px`);
        stage.style.setProperty("--se-slide-h", `${expandedH}px`);

        const slidesTrack = slidesTrackRef.current;
        if (slidesTrack) {
          slidesTrack.style.top = `${endTop}px`;
          slidesTrack.style.height = `${expandedH}px`;
          slidesTrack.style.paddingLeft = `${endLeft}px`;
          slidesTrack.style.paddingRight = `${endRight}px`;
        }

        const maxTranslateX = slidesTrack
          ? Math.max(0, slidesTrack.scrollWidth - stageW)
          : 0;

        metricsRef.current = {
          stageW,
          stageH,
          expandSpan,
          horizSpan,
          totalSpan,
          startTop,
          startRight,
          startBottom,
          startLeft,
          endTop,
          endRight,
          endBottom,
          endLeft,
          restCenterY: startTop + restH / 2,
          endCenterY: endTop + expandedH / 2,
          maxTranslateX,
        };
      } else {
        metricsRef.current = {
          ...metricsRef.current,
          stageW,
          stageH,
          expandSpan,
          horizSpan: 0,
          totalSpan: expandSpan,
        };
      }
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const span = Math.max(1, metricsRef.current.totalSpan);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.00025) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? window.requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      if (propsRef.current.smoothing <= 0 || reduceMotion || isCoarsePointer) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure(false);
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure(true);
    target = readProgress();
    current = target;
    applyProgress(current);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measure(true);
        target = readProgress();
        current = target;
        applyProgress(current);
      });
    }

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const ro = new ResizeObserver(onResize);
    ro.observe(root);
    if (headerWrapRef.current) ro.observe(headerWrapRef.current);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll, hasHorizontal, slideCount]);

  // Fallback acessível para prefers-reduced-motion quando em modo horizontal
  const reducedMotionFallback = hasHorizontal ? (
    <div className="hidden motion-reduce:block">
      {header ? (
        <div className="mx-auto max-w-[1240px] px-5 pt-20 pb-10 sm:px-8 sm:pt-24 lg:px-10">
          {header}
        </div>
      ) : null}
      <div className="px-3 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
            {horizontalSlides?.map((slide, index) => (
              <div
                key={index}
                className="aspect-[16/9] w-full shrink-0 snap-center overflow-hidden rounded-[20px]"
              >
                {slide}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  const standardMedia =
    mediaType === "video" ? (
      <video
        className="h-full w-full select-none object-cover"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : mediaItems && mediaItems.length > 0 ? (
      <>
        {mediaItems.map((item, idx) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={item.src}
            className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-700 ease-[var(--ease-elevato)] ${
              idx === activeMediaIndex ? "opacity-100" : "opacity-0"
            }`}
            src={item.src}
            alt={item.alt}
            style={{ objectPosition: item.objectPosition ?? objectPosition }}
            draggable={false}
          />
        ))}
      </>
    ) : (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        className="h-full w-full select-none object-cover"
        src={src}
        alt={alt}
        style={{ objectPosition }}
        draggable={false}
      />
    );

  return (
    <>
      {reducedMotionFallback}

      <div
        ref={rootRef}
        className={`relative w-full ${hasHorizontal ? "motion-reduce:hidden" : "h-full"} ${
          useWindowScroll
            ? ""
            : "overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        } ${className}`.trim()}
        style={style}
        {...rest}
      >
        <div ref={trackRef} className="relative w-full">
          <div
            ref={stageRef}
            className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-canvas [--se-end-radius:20px] [--se-title-size:4rem] sm:h-[100svh]"
          >
            {/* Cabeçalho em repouso (acima do frame recolhido; sobe e some ao expandir) */}
            {header ? (
              <div
                ref={headerWrapRef}
                className="absolute inset-x-0 top-0 z-20 mx-auto max-w-[1240px] px-5 pt-[88px] will-change-[opacity,transform] sm:px-8 sm:pt-[98px] lg:px-10 lg:pt-[104px]"
              >
                {header}
              </div>
            ) : null}

            {/* Frame expansível via clip-path */}
            <div
              ref={frameRef}
              className="absolute inset-0 z-10 [clip-path:inset(42%_34%_14%_34%_round_24px)] [will-change:clip-path]"
            >
              {hasHorizontal ? (
                <div
                  ref={slidesTrackRef}
                  className={`absolute left-0 flex flex-nowrap items-stretch will-change-transform ${
                    fullBleed ? "gap-1.5 sm:gap-2" : "gap-5 sm:gap-7"
                  }`}
                >
                  {horizontalSlides?.map((slide, index) => (
                    <div
                      key={index}
                      style={{
                        width: fullBleed
                          ? "var(--se-slide-w, 100vw)"
                          : "var(--se-slide-w, min(1240px, 90vw))",
                        height: fullBleed
                          ? "var(--se-slide-h, 100svh)"
                          : "var(--se-slide-h, 54svh)",
                        borderRadius: "var(--se-end-radius, 0px)",
                      }}
                      className="relative shrink-0 overflow-hidden"
                    >
                      {index === 0 ? (
                        <div
                          ref={firstSlideZoomRef}
                          className="h-full w-full origin-top will-change-transform"
                        >
                          {slide}
                        </div>
                      ) : (
                        slide
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div
                    ref={mediaRef}
                    className="absolute inset-0 h-full w-full origin-center will-change-transform"
                  >
                    {standardMedia}
                  </div>
                  <div
                    ref={scrimRef}
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,5,14,0.94)_0%,rgba(24,7,49,0.74)_30%,rgba(18,14,34,0.26)_56%,rgba(7,5,14,0.12)_82%)] opacity-0"
                  />
                  {children ? (
                    <div
                      ref={overlayRef}
                      className="pointer-events-none absolute inset-0 flex flex-col justify-end overflow-y-auto px-5 pt-20 pb-6 opacity-0 [will-change:opacity,transform] sm:px-8 sm:pb-9 lg:px-10 lg:pb-11"
                    >
                      {children}
                    </div>
                  ) : null}
                </>
              )}
            </div>

            {title ? (
              <div
                ref={titleRef}
                className="pointer-events-none absolute inset-0 z-20 m-0 flex items-center justify-center px-4 text-center font-bold leading-none tracking-[-0.03em] text-white mix-blend-difference [font-size:var(--se-title-size)] [will-change:opacity,transform]"
              >
                {title}
              </div>
            ) : null}

            {scrollHint ? (
              <div
                ref={hintRef}
                className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex items-center justify-center text-center text-[0.75rem] font-medium tracking-[0.04em] text-muted [will-change:opacity,transform] sm:text-[0.8125rem]"
              >
                {scrollHint}
              </div>
            ) : null}

            {/* Indicador discreto de progresso do scroll horizontal (alinhado ao Navbar) */}
            {hasHorizontal && showProgress ? (
              <div
                ref={progressWrapRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-4 z-20 px-3 opacity-0 [will-change:opacity,transform] sm:bottom-5 sm:px-6 lg:px-8"
              >
                <div className="mx-auto flex max-w-[1240px] items-center gap-4">
                  <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-border-subtle">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#C526FF] via-[#8A3FFC] to-[#6C2BFF]"
                    />
                  </div>
                  <span
                    ref={counterRef}
                    className="font-editorial text-[11px] font-medium tracking-[0.14em] text-muted tabular-nums"
                  >
                    01 / {String(slideCount).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
