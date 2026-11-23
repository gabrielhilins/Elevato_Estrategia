"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

/**
 * Trava o scroll da página inteira (html, body e Lenis) enquanto um modal estiver aberto,
 * compensando a largura da barra de rolagem para evitar deslocamento horizontal (CLS).
 */
export function useModalScrollLock(isLocked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!isLocked) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const prevHtmlOverscroll = html.style.overscrollBehavior;

    lenis?.stop();
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      lenis?.start();
    };
  }, [isLocked, lenis]);
}
