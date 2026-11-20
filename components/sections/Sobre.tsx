"use client";

import Image from "next/image";
import { FiArrowDown, FiImage } from "react-icons/fi";
import ScrollExpand from "@/components/ui/ScrollExpand";
import {
  SOBRE_CONTENT,
  SOBRE_GALLERY_ITEMS,
  type SobreGalleryItem,
} from "@/data/sobre";

function SobreSlideCard({ item }: { item: SobreGalleryItem }) {
  return (
    <figure className="group relative h-full w-full overflow-hidden rounded-[inherit] bg-[#DCDCE0] dark:bg-[#191920]">
      {item.src ? (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="100vw"
          draggable={false}
          style={{ objectPosition: item.objectPosition ?? "center center" }}
          className="pointer-events-none object-cover transition-transform duration-700 ease-[var(--ease-elevato)] group-hover:scale-[1.02]"
        />
      ) : (
        <div
          role="img"
          aria-label={item.alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#E4E4E8] via-[#DCDCE0] to-[#D4D4DA] dark:from-[#1E1E26] dark:via-[#18181F] dark:to-[#14141A]"
        >
          <FiImage
            aria-hidden="true"
            className="h-12 w-12 stroke-[1.5] text-[#8A8A92] transition-transform duration-500 ease-[var(--ease-elevato)] group-hover:scale-105 sm:h-16 sm:w-16 dark:text-[#6E6E78]"
          />
        </div>
      )}
    </figure>
  );
}

const SOBRE_HEADER = (
  <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
    <h2
      data-aos="fade-up"
      className="font-display text-[2.25rem] font-bold uppercase leading-[0.98] tracking-[0.08em] text-primary sm:text-[3.5rem] sm:tracking-[0.1em] lg:text-[4.25rem] lg:tracking-[0.12em]"
    >
      {SOBRE_CONTENT.title}
    </h2>
    <p
      data-aos="fade-up"
      data-aos-delay="120"
      className="mt-4 max-w-[62ch] font-sans text-[0.875rem] leading-[1.62] text-secondary sm:mt-5 sm:text-[0.9375rem] lg:text-[1rem]"
    >
      {SOBRE_CONTENT.subtitle}
    </p>
  </header>
);

const SOBRE_SCROLL_HINT = (
  <span className="inline-flex items-center gap-1.5">
    <span>{SOBRE_CONTENT.scrollHint}</span>
    <FiArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
  </span>
);

const SOBRE_SLIDES = SOBRE_GALLERY_ITEMS.map((item) => (
  <SobreSlideCard key={item.id} item={item} />
));

export function Sobre() {
  return (
    <section
      id="sobre"
      aria-label="Sobre nós"
      className="relative w-full scroll-mt-0 border-b border-border-subtle bg-canvas"
    >
      <ScrollExpand
        useWindowScroll
        fullBleed
        header={SOBRE_HEADER}
        scrollHint={SOBRE_SCROLL_HINT}
        horizontalSlides={SOBRE_SLIDES}
        startWidth={46}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.2}
        scrollDistance={0.9}
        horizontalScrollPerSlide={0.75}
        holdDistance={0.2}
        smoothing={0.1}
      />
    </section>
  );
}
