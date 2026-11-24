"use client";

import { useState } from "react";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import type { VideoWork } from "@/data/videos";

interface InstitutionalVideosGridProps {
  videos: readonly VideoWork[];
  onSelectVideo: (index: number) => void;
}

export function InstitutionalVideosGrid({
  videos,
  onSelectVideo,
}: InstitutionalVideosGridProps) {
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);

  return (
    <div className="mt-10 sm:mt-12 lg:mt-14">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
        {videos.map((video, index) => (
          <article
            key={video.id}
            data-aos="fade-up"
            data-aos-delay={index * 120}
            className="flex flex-col"
          >
            <button
              type="button"
              onClick={() => onSelectVideo(index)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHoveredVideoId(video.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setHoveredVideoId(null);
              }}
              aria-label={`Reproduzir ${video.title} em tela cheia`}
              className="group relative aspect-[16/9] w-full cursor-pointer touch-manipulation overflow-hidden rounded-[22px] border-0 bg-[#111116] text-left shadow-[0_14px_34px_-14px_rgba(8,8,10,0.28)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(108,43,255,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <SkeletonImage
                src={video.poster}
                alt={video.title || ""}
                fill
                sizes="(max-width: 640px) 96vw, (max-width: 1024px) 48vw, 600px"
                className="object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03]"
              />

              {/* Carrega o stream do vídeo APENAS se o usuário estiver com o cursor sobre ele */}
              {hoveredVideoId === video.id && (
                <video
                  src={video.videoUrl}
                  poster={video.poster}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex items-center justify-center px-2 sm:bottom-4">
                <span className="inline-flex items-center gap-1.5 bg-transparent px-2 py-1 text-[11px] font-medium tracking-tight text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] [transform:translateZ(0)] [-webkit-font-smoothing:subpixel-antialiased] transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:scale-105 group-hover:text-white sm:text-[12px]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3 w-3 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                  </svg>
                  <span className="whitespace-nowrap">
                    clique para ver em tela cheia
                  </span>
                </span>
              </div>
            </button>

            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[1.0625rem] font-semibold leading-tight text-primary sm:text-[1.125rem]">
                {video.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
