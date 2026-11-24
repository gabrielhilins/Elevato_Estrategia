"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

const SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
  " ",
]);

function isInsideScrollableArea(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const scrollable = target.closest("[data-lenis-prevent]");
  if (!scrollable) return false;
  return scrollable.scrollHeight > scrollable.clientHeight;
}

/**
 * Trava o scroll da página inteira (Lenis + eventos de wheel/touch/teclado) enquanto
 * um modal estiver aberto, sem alterar `overflow` do html/body — evitando reflow na abertura
 * e qualquer deslocamento/reposicionamento da página ao fechar.
 */
export function useModalScrollLock(isLocked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!isLocked) return;

    const html = document.documentElement;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    html.style.overscrollBehavior = "none";

    lenis?.stop();

    const onWheelOrTouch = (event: Event) => {
      if (isInsideScrollableArea(event.target)) return;
      event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(event.key)) return;
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }
      if (isInsideScrollableArea(target)) return;
      event.preventDefault();
    };

    window.addEventListener("wheel", onWheelOrTouch, { passive: false });
    window.addEventListener("touchmove", onWheelOrTouch, { passive: false });
    window.addEventListener("keydown", onKeyDown, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheelOrTouch);
      window.removeEventListener("touchmove", onWheelOrTouch);
      window.removeEventListener("keydown", onKeyDown);
      html.style.overscrollBehavior = prevHtmlOverscroll;
      lenis?.start();
    };
  }, [isLocked, lenis]);
}
