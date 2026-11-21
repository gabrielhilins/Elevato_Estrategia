"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowLeft, FiPlay } from "react-icons/fi";
import { ALL_VIDEO_WORKS, type VideoWork } from "@/data/videos";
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Reproduzir vídeo em tela cheia"
      className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[20px] border border-border-subtle bg-[#111116] text-left shadow-[0_14px_34px_-14px_rgba(8,8,10,0.28)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_22px_44px_-14px_rgba(108,43,255,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-white/10 dark:hover:border-brand-accent/60"
    >
      <Image
        src={video.poster}
        alt=""
        fill
        loading="lazy"
        sizes="(max-width: 479px) 92vw, (max-width: 1023px) 46vw, 32vw"
        className="object-cover object-center transition-transform duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03]"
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
      aria-label="Acervo completo de vídeos"
      className="min-h-screen w-full bg-canvas py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-secondary transition-colors duration-200 hover:border-brand/40 hover:text-primary dark:hover:border-brand-accent/50"
          >
            <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Voltar</span>
          </Link>
        </div>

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
