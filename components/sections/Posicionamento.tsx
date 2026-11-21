import Image from "next/image";

export function Posicionamento() {
  return (
    <section
      id="posicionamento"
      aria-label="Posicionamento de marca"
      className="on-night surface-night-violet grain relative isolate flex min-h-[30rem] w-full flex-col overflow-hidden sm:min-h-[36rem] lg:min-h-[42rem]"
    >
      {/* Foto da sede em duotone violeta (a luminância da foto pinta sobre o violeta da superfície) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
      >
        <Image
          src="/img/sede/ambiente-posicionamento.webp"
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-[center_38%] opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--violet-deep-a)]/75 via-[var(--violet-deep-a)]/20 to-[var(--violet-deep-a)]/85" />
      </div>

      {/* Réguas verticais de 1px, como nos criativos */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <span className="absolute inset-y-0 left-[5%] w-px bg-[var(--hairline-night)]" />
        <span className="absolute inset-y-0 left-[9%] hidden w-px bg-white/10 sm:block" />
        <span className="absolute inset-y-0 left-[22%] hidden w-px bg-[var(--hairline-night)] lg:block" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="flex flex-1 flex-col items-center justify-center py-14 text-center sm:py-16"
        >
          <p className="max-w-[22ch] text-[clamp(1.875rem,1.2rem+2.8vw,3.5rem)] font-light leading-[1.1] tracking-[-0.03em] text-[var(--text-on-night-soft)] sm:max-w-[26ch]">
            Nosso foco é construir um <em className="t-em">posicionamento forte</em>{" "}
            para a sua marca.
          </p>
        </div>
      </div>
    </section>
  );
}
