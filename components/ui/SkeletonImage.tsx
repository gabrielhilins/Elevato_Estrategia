"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";

interface SkeletonImageProps extends ImageProps {
  /** Estilo do skeleton: "dark" para fundos escuros (padrão) ou "theme" para adaptar ao tema */
  skeletonTone?: "dark" | "theme";
  /** Desativa o fundo do skeleton (útil para recortes transparentes como PNG/WebP com alfa) */
  hideSkeleton?: boolean;
  /** Classe extra para o overlay do skeleton */
  skeletonClassName?: string;
}

/**
 * Wrapper sobre `next/image` com skeleton shimmer enquanto a imagem carrega
 * e transição suave de opacidade ao concluir, evitando flashes escuros ou "spawn" abrupto.
 */
export function SkeletonImage({
  skeletonTone = "dark",
  hideSkeleton = false,
  skeletonClassName = "",
  className = "",
  onLoad,
  onError,
  alt,
  ...props
}: SkeletonImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Se a imagem já estiver em cache no primeiro mount, evita piscar o skeleton
  const handleImgRef = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, []);

  const shimmerClass =
    skeletonTone === "theme" ? "skeleton-shimmer" : "skeleton-shimmer-dark";

  return (
    <>
      {!hideSkeleton && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-[var(--ease-elevato)] ${shimmerClass} ${
            isLoaded ? "opacity-0" : "opacity-100"
          } ${skeletonClassName}`}
        />
      )}
      <Image
        {...props}
        ref={handleImgRef}
        alt={alt}
        onLoad={(event) => {
          setIsLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setIsLoaded(true);
          onError?.(event);
        }}
        className={`${className} transition-opacity duration-500 ease-[var(--ease-elevato)] ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
