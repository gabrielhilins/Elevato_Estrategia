"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VideoWork } from "@/data/videos";

export function getCircularOffset(
  index: number,
  active: number,
  total: number,
): number {
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

interface VideoCardMediaProps {
  video: VideoWork;
  isActive: boolean;
  isVisible: boolean;
  isMobileViewport: boolean;
  allLoaded: boolean;
  shouldMountVideo: boolean;
  shouldPlay: boolean;
}

export function VideoCardMedia({
  video,
  isActive,
  isVisible,
  isMobileViewport,
  allLoaded,
  shouldMountVideo,
  shouldPlay,
}: VideoCardMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const canMountCardVideo =
    shouldMountVideo && (isMobileViewport ? isActive : isVisible);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !canMountCardVideo) return;

    if (shouldPlay) {
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignora bloqueio temporário de autoplay pelo navegador
        });
      }
    } else {
      el.pause();
    }
  }, [shouldPlay, canMountCardVideo]);

  const mediaToneClass = isActive
    ? "brightness-100 group-hover:brightness-[1.04]"
    : "brightness-[0.82] group-hover:brightness-[0.95]";

  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 bg-gradient-to-tr from-[#111116] via-[#22222c] to-[#111116] transition-opacity duration-700 ${
          allLoaded ? "pointer-events-none opacity-0" : "animate-pulse opacity-100"
        }`}
      />

      <div
        className={`relative h-full w-full transition-opacity duration-500 ${
          allLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src={video.poster}
          alt="Capa do vídeo"
          fill
          sizes="(max-width: 640px) 292px, (max-width: 1024px) 420px, 576px"
          draggable={false}
          priority={isVisible}
          className={`pointer-events-none object-cover transition-[transform,filter] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03] ${mediaToneClass}`}
        />

        {canMountCardVideo && (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.poster}
            autoPlay={shouldPlay}
            loop
            muted
            playsInline
            preload={isActive ? "auto" : "metadata"}
            onLoadedData={() => setIsVideoReady(true)}
            onCanPlay={() => setIsVideoReady(true)}
            onPlaying={() => setIsVideoReady(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03] ${mediaToneClass} ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/25 transition-opacity duration-300 group-hover:from-black/35 group-hover:via-black/5 group-hover:to-black/15"
      />
    </>
  );
}
