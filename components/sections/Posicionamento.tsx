import Image from "next/image";

export function Posicionamento() {
  return (
    <section
      id="posicionamento"
      aria-label="Posicionamento de marca"
      className="on-night surface-night-violet grain relative isolate flex min-h-[22rem] w-full flex-col overflow-hidden sm:min-h-[25rem] lg:min-h-[28rem]"
    >
      {/* Foto da sede em duotone violeta sutil */}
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
          className="object-cover object-[center_38%] opacity-15 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--violet-deep-a)]/75 via-[var(--violet-deep-a)]/25 to-[var(--violet-deep-a)]/85" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="flex flex-1 flex-col items-center justify-center py-12 text-center sm:py-14"
        >
          <p className="max-w-xs text-[1.125rem] font-light leading-[1.4] tracking-[-0.015em] text-[#F7F7F5]/95 sm:max-w-none sm:text-[1.375rem] lg:text-[1.625rem]">
            Nosso foco é construir um <em className="t-em">posicionamento forte</em>{" "}
            para a sua marca.
          </p>
        </div>
      </div>
    </section>
  );
}
