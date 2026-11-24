import Image from "next/image";

export function Posicionamento() {
  return (
    <section
      id="posicionamento"
      aria-label="Posicionamento de marca"
      className="relative isolate flex min-h-[24rem] w-full flex-col overflow-hidden bg-canvas sm:min-h-[28rem] lg:min-h-[32rem]"
    >
      {/* Atmosfera editorial limpa em Light e Dark Mode: grid discreto + halo radial sutil + marca d'água da seta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
      >
        <div
          className="dot-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_15%,transparent_85%)] dark:opacity-20"
        />
        {/* Glow roxo suave em camadas com falloff natural (sem bordas retangulares) */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_85%_52%_at_50%_50%,rgba(108,43,255,0.14)_0%,rgba(139,92,246,0.06)_42%,rgba(139,92,246,0.015)_72%,transparent_94%)] dark:bg-[radial-gradient(ellipse_85%_52%_at_50%_50%,rgba(108,43,255,0.24)_0%,rgba(139,92,246,0.10)_42%,rgba(139,92,246,0.025)_72%,transparent_94%)]"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_44%_38%_at_50%_50%,rgba(167,139,250,0.12)_0%,rgba(167,139,250,0.03)_50%,transparent_85%)] dark:bg-[radial-gradient(ellipse_44%_38%_at_50%_50%,rgba(167,139,250,0.14)_0%,rgba(167,139,250,0.04)_50%,transparent_85%)]"
        />
        <Image
          src="/img/marca/setinha preta.svg"
          alt=""
          width={260}
          height={260}
          className="absolute left-1/2 top-1/2 block h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.04] sm:h-[260px] sm:w-[260px] dark:hidden"
        />
        <Image
          src="/img/marca/setinha branca.svg"
          alt=""
          width={260}
          height={260}
          className="absolute left-1/2 top-1/2 hidden h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.04] sm:h-[260px] sm:w-[260px] dark:block"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="flex flex-1 flex-col items-center justify-center py-12 text-center sm:py-14"
        >
          <p className="max-w-[20ch] font-display text-[1.1875rem] font-light italic leading-[1.4] tracking-[-0.02em] text-primary/90 sm:max-w-none sm:whitespace-nowrap sm:text-[1.4375rem] lg:text-[1.75rem]">
            Nosso foco é construir um{" "}
            <em className="t-em font-semibold">posicionamento forte</em> para a
            sua marca.
          </p>
        </div>
      </div>
    </section>
  );
}
