import Image from "next/image";

export function Fundadores() {
  return (
    <section
      id="fundadores"
      aria-label="Fundadores da Elevato Estratégia"
      className="relative w-full overflow-x-clip border-t border-border-subtle bg-canvas pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Retrato vertical original em alta nitidez */}
          <div
            data-aos="fade-right"
            data-aos-duration="850"
            className="flex justify-center lg:col-span-5 lg:justify-start"
          >
            <div className="relative aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-[24px] border border-border-subtle bg-surface shadow-[0_20px_50px_-24px_rgba(8,8,10,0.2)] sm:max-w-[400px] lg:max-w-none dark:shadow-[0_26px_60px_-22px_rgba(0,0,0,0.72)]">
              <Image
                src="/img/fundadores/Retrato elegante dos fundadores.webp"
                alt="Palloma Spala e Ivan Boone, fundadores da Elevato Estratégia"
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 400px, 480px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Nomes e Subtítulo */}
          <div
            data-aos="fade-left"
            data-aos-delay="150"
            data-aos-duration="850"
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:pl-4 lg:text-left"
          >
            <h3 className="font-display text-[1.75rem] font-normal italic leading-[1.18] tracking-[-0.025em] text-primary sm:text-[2.25rem] lg:text-[2.5rem]">
              Palloma Spala e Ivan Boone
            </h3>

            <p className="mt-2 font-sans text-[0.9375rem] font-normal italic tracking-[0.01em] text-secondary sm:text-[1.0625rem]">
              Fundadores da Elevato Estratégia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
