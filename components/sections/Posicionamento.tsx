import Image from "next/image";

export function Posicionamento() {
  return (
    <section
      id="posicionamento"
      aria-label="Posicionamento de marca"
      className="relative flex min-h-[360px] w-full items-center justify-center overflow-hidden bg-[#08080A] py-16 sm:min-h-[400px] sm:py-20 lg:min-h-[440px] lg:py-24"
    >
      {/* Imagem de fundo da sede com opacidade e presença equilibradas */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <Image
          src="/img/sede/ambiente-posicionamento.webp"
          alt="Ambiente da sede Elevato com iluminação roxa"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-[center_38%] opacity-50"
        />

        {/* Overlay escuro translúcido para garantir contraste e legibilidade com a nova tonalidade roxa */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#08080A]/50"
        />
      </div>

      {/* Conteúdo central */}
      <div
        data-aos="zoom-in"
        data-aos-duration="900"
        className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center justify-center px-4 text-center sm:px-6"
      >
        <p className="max-w-xs font-sans text-[1.125rem] font-light italic leading-[1.4] tracking-[-0.01em] text-[#F7F7F5]/85 xs:max-w-md sm:max-w-none sm:whitespace-nowrap sm:text-[1.25rem] md:text-[1.375rem] lg:text-[1.5rem]">
          Nosso foco é construir um posicionamento forte para a sua marca.
        </p>
      </div>
    </section>
  );
}
