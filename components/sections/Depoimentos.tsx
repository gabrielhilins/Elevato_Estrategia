import { SectionTitle } from "@/components/ui/SectionTitle";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import {
  DEPOIMENTOS_CONTENT,
  TESTIMONIALS,
  type TestimonialItem,
} from "@/data/depoimentos";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const initials = getInitials(item.author);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-border-subtle bg-surface p-6 shadow-[0_4px_18px_-10px_rgba(8,8,10,0.06)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_14px_32px_-14px_rgba(108,43,255,0.14)] sm:p-7 dark:shadow-[0_6px_22px_-12px_rgba(0,0,0,0.45)] dark:hover:border-brand-accent/45 dark:hover:shadow-[0_16px_36px_-14px_rgba(108,43,255,0.22)]">
      {/* Filete especular superior de 1px que acende no hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:via-brand-accent/70"
      />

      {/* Cabeçalho do card: avatar circular, nome e empresa */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-soft sm:h-13 sm:w-13">
            {item.avatar ? (
              <SkeletonImage
                src={item.avatar}
                alt={`Foto de ${item.author}`}
                fill
                sizes="52px"
                skeletonTone="theme"
                className="object-cover object-center"
              />
            ) : (
              <span
                aria-hidden="true"
                className="font-display text-sm font-bold tracking-[-0.02em] text-brand sm:text-[0.9375rem] dark:text-brand-lilac"
              >
                {initials}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-[1.0625rem] font-semibold leading-[1.2] tracking-[-0.02em] text-primary sm:text-[1.125rem]">
              {item.author}
            </h3>
            <p className="mt-1 font-sans text-[0.8125rem] leading-[1.4] text-secondary">
              {item.role}{" "}
              <span className="font-medium text-primary/85">{item.company}</span>
            </p>
          </div>
        </div>

        {/* Aspas geométricas sutis */}
        <span
          aria-hidden="true"
          className="shrink-0 select-none font-display text-[2.5rem] font-bold leading-[0.8] text-brand/25 transition-colors duration-300 group-hover:text-brand/45 dark:text-brand-lilac/25 dark:group-hover:text-brand-lilac/45"
        >
          &ldquo;
        </span>
      </div>

      {/* Texto do depoimento alinhado à esquerda para evitar espaçamentos irregulares entre palavras */}
      <blockquote className="mt-4 flex-1 border-t border-border-subtle pt-4">
        <p className="text-left font-sans text-[0.9375rem] leading-[1.68] text-primary/85 sm:text-[0.96875rem]">
          &ldquo;{item.quote}&rdquo;
        </p>
      </blockquote>
    </article>
  );
}

export function Depoimentos() {
  // Ordena por tamanho do texto para agrupar os 3 mais curtos na linha superior (1/3) e os 2 mais longos na inferior (1/2)
  const orderedTestimonials = [...TESTIMONIALS].sort(
    (a, b) => a.quote.length - b.quote.length,
  );

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className="relative w-full scroll-mt-20 overflow-x-clip bg-canvas py-[var(--section-y)]"
    >
      {/* Pauta Quíntupla vertical + dissolve basal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="mx-auto flex h-full max-w-[1240px] justify-end px-5 sm:px-8 lg:px-10">
          <div className="hidden h-full grid-cols-5 gap-8 opacity-40 sm:grid dark:opacity-25">
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-canvas-lilac" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho da seção */}
        <header
          data-aos="fade-up"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <SectionTitle id="depoimentos-heading">{DEPOIMENTOS_CONTENT.title}</SectionTitle>
          <p className="mt-2.5 font-sans text-[0.9375rem] font-medium tracking-[0.01em] text-secondary sm:text-[1rem] lg:text-[1.0625rem]">
            {DEPOIMENTOS_CONTENT.subtitle}
          </p>
        </header>

        {/* Grid responsivo equilibrado (3 mais curtos + 2 mais longos em telas grandes, 2 + 2 + 1 em tablets, 1 coluna no mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-6">
          {orderedTestimonials.map((item, index) => {
            const isBottomRow = index >= 3;
            const isLast = index === orderedTestimonials.length - 1;
            const gridClassName = isBottomRow
              ? isLast
                ? "md:col-span-2 lg:col-span-3"
                : "lg:col-span-3"
              : "lg:col-span-2";

            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={index * 90}
                className={`${gridClassName} h-full`}
              >
                <TestimonialCard item={item} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
