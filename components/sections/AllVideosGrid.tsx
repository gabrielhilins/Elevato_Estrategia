"use client";

import { useState } from "react";
import { FiPlay } from "react-icons/fi";
import { ALL_VIDEO_WORKS, type VideoWork } from "@/data/videos";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { VideoModal } from "./VideoModal";

function VideoGridCard({
  video,
  onClick,
}: {
  video: VideoWork;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsHovered(false);
      }}
      aria-label="Reproduzir vídeo em tela cheia"
      className="group relative aspect-[9/16] w-full cursor-pointer touch-manipulation overflow-hidden rounded-[20px] border-0 bg-[#111116] text-left shadow-[0_14px_34px_-14px_rgba(8,8,10,0.28)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(108,43,255,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <SkeletonImage
        src={video.poster}
        alt=""
        fill
        loading="lazy"
        sizes="(max-width: 479px) 92vw, (max-width: 1023px) 46vw, 32vw"
        className="object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03]"
      />

      {isHovered && (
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

      {/* Vinheta sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
      />

      {/* Ícone de play centralizado discreto */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#08080A]/65 text-white shadow-lg backdrop-blur-sm transition-all duration-300 ease-[var(--ease-elevato)] group-hover:scale-110 group-hover:border-white/55 group-hover:bg-brand/90"
      >
        <FiPlay className="ml-0.5 h-5 w-5 fill-current" />
      </span>
    </button>
  );
}

export function AllVideosGrid() {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="videos-page-heading"
      className="min-h-screen w-full bg-canvas pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 lg:px-10">
        {/* Cabeçalho da página: Título "Vídeos" + Subtítulo */}
        <header className="mx-auto mb-10 flex max-w-2xl flex-col items-center text-center sm:mb-12 lg:mb-14">
          <h1
            id="videos-page-heading"
            className="t-h2 font-semibold italic tracking-[-0.035em] text-brand-vivid"
          >
            Vídeos
          </h1>
          <p className="mt-2.5 font-sans text-[0.9375rem] font-medium tracking-[0.01em] text-secondary sm:mt-3 sm:text-[1rem] lg:text-[1.0625rem]">
            Vídeos produzidos para posicionar e gerar resultados para nossos clientes.
          </p>
        </header>

        {/* Grid responsivo simples dos vídeos */}
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {ALL_VIDEO_WORKS.map((video, index) => (
            <VideoGridCard
              key={video.id}
              video={video}
              onClick={() => setModalIndex(index)}
            />
          ))}
        </div>
      </div>

      <VideoModal
        videos={ALL_VIDEO_WORKS}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onSelectIndex={(nextIndex) => setModalIndex(nextIndex)}
      />
    </section>
  );
}
