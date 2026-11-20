import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";

interface InstagramPhoneProps {
  href: string;
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

function InstagramPhone({
  href,
  src,
  alt,
  priority = false,
  className = "",
}: InstagramPhoneProps) {
  return (
    <div className={`group relative w-[256px] shrink-0 hover:z-30 sm:w-[258px] md:w-[276px] lg:w-[292px] xl:w-[308px] ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={alt}
        className="block transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-2.5"
      >
        {/* Chassis minimalista estilo iPhone */}
        <div className="relative overflow-hidden rounded-[38px] border border-black/15 bg-gradient-to-b from-[#2F2F38] via-[#17171D] to-[#0A0A0E] p-[7px] shadow-[0_28px_60px_-20px_rgba(8,8,10,0.42)] transition-[border-color,box-shadow] duration-300 ease-[var(--ease-elevato)] group-hover:border-brand-accent/60 group-hover:shadow-[0_32px_68px_-16px_rgba(108,43,255,0.38)] dark:border-white/15 dark:shadow-[0_32px_68px_-18px_rgba(0,0,0,0.88)] dark:group-hover:border-brand-accent/70 dark:group-hover:shadow-[0_34px_72px_-16px_rgba(138,63,252,0.44)]">
          {/* Reflexo metálico lateral do chassi */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />

          {/* Tela com a captura oficial aprovada */}
          <div className="relative aspect-[39/52] w-full overflow-hidden rounded-[31px] bg-[#0B0D12]">
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[8px] z-20 h-[15px] w-[58px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
            />

            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 640px) 256px, 308px"
              className="select-none object-cover object-top"
            />

            {/* Fade sutil na base para encerrar o enquadramento com elegância */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#08080A]/85 via-[#08080A]/40 to-transparent"
            />
          </div>
        </div>
      </a>
    </div>
  );
}

export function CTA() {
  return (
    <section
      id="contato"
      aria-labelledby="cta-heading"
      className="relative flex min-h-[90vh] w-full scroll-mt-20 flex-col justify-center overflow-x-clip bg-canvas py-16 sm:py-20 lg:min-h-screen lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1340px] px-4 sm:px-8 lg:px-10">
        {/* ==================== PALCO / CONTAINER EDITORIAL DO CTA ==================== */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="relative overflow-hidden rounded-[28px] border border-border-subtle bg-gradient-to-br from-surface via-surface to-[#F4EEFF]/80 px-6 py-14 shadow-[0_24px_70px_-28px_rgba(8,8,10,0.14)] sm:rounded-[36px] sm:px-12 sm:py-20 lg:px-16 lg:py-24 xl:px-20 xl:py-28 dark:border-white/10 dark:from-[#101016] dark:via-[#0D0D13] dark:to-[#170E2B] dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.78)]"
        >
          {/* Filete especular superior em degradê da marca */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent"
          />

          {/* Grid sutil de pontos com fade radial no fundo do card */}
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_80%_at_70%_50%,#000_25%,transparent_100%)] dark:opacity-30"
          />

          {/* Halos atmosféricos da marca concentrados atrás dos celulares */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-brand/16 blur-[110px] sm:h-[540px] sm:w-[540px] dark:bg-brand/28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[18%] -bottom-24 h-[280px] w-[380px] rounded-full bg-brand-magenta/12 blur-[95px] dark:bg-brand-magenta/20"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            {/* ==================== COLUNA DE TEXTO E BOTÕES ==================== */}
            <div
              data-aos="fade-right"
              data-aos-delay="120"
              className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left"
            >
              <h2 id="cta-heading" className="font-display text-primary">
                <span className="block text-[1.55rem] font-normal leading-[1.2] tracking-[-0.02em] text-secondary sm:text-[1.85rem] lg:text-[2.1rem]">
                  Sua história merece ser
                </span>
                <span className="mt-1.5 block text-[2.75rem] font-bold leading-[1.02] tracking-[-0.04em] text-primary sm:text-[3.5rem] lg:text-[4rem]">
                  bem contada,
                </span>
                <span className="mt-4 block font-sans text-[1.125rem] font-normal leading-[1.6] tracking-[-0.01em] text-secondary sm:mt-4.5 sm:text-[1.25rem] lg:text-[1.375rem]">
                  e a gente{" "}
                  <mark className="inline-block rounded-[6px] bg-brand px-2.5 py-0.5 font-semibold text-white shadow-[0_6px_18px_-6px_rgba(108,43,255,0.55)]">
                    sabe como fazer isso.
                  </mark>
                </span>
              </h2>

              <div className="mt-9 flex w-full flex-col items-center gap-3.5 sm:mt-10 sm:w-auto lg:items-start">
                {/* Botão Primário: WhatsApp */}
                <a
                  href="https://wa.me/5527981446677?text=Ol%C3%A1!%20Quero%20contar%20a%20hist%C3%B3ria%20da%20minha%20marca%20com%20a%20Elevato%20Estrat%C3%A9gia."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 py-3.5 font-sans text-[0.96875rem] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-8px_rgba(108,43,255,0.56)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_16px_34px_-8px_rgba(138,63,252,0.7)] sm:w-auto"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-[var(--ease-elevato)] group-hover:translate-x-full"
                  />
                  <span className="relative">Quero contar minha história com vocês</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="relative h-4 w-4 shrink-0 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                {/* Botão Secundário: Acompanhe a Elevato no Instagram */}
                <a
                  href="https://www.instagram.com/agenciaelevato/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-brand bg-transparent px-7 py-3 font-sans text-[0.96875rem] font-semibold leading-none tracking-[-0.01em] text-brand transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:bg-brand/10 hover:shadow-[0_10px_24px_-6px_rgba(108,43,255,0.25)] sm:w-auto dark:border-brand-accent dark:text-brand-lilac dark:hover:bg-brand/15"
                >
                  <FaInstagram aria-hidden="true" className="h-4 w-4 shrink-0 text-current" />
                  <span>Acompanhe a Elevato no Instagram</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>

            {/* ==================== COLUNA DOS CELULARES EM DIAGONAL ==================== */}
            <div className="relative flex items-center justify-center py-6 sm:py-10 lg:col-span-7">
              {/* Anéis geométricos decorativos sutis atrás da composição diagonal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/15 sm:h-[470px] sm:w-[470px] lg:h-[520px] lg:w-[520px] dark:border-brand-accent/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/15 sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px] dark:border-white/10"
              />

              {/* Composição diagonal dos 2 aparelhos */}
              <div className="relative z-10 flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-center sm:gap-0">
                {/* Celular 1 — Palloma Spala (inclinado à esquerda, elevado) */}
                <div data-aos="zoom-in-up" data-aos-delay="180" data-aos-duration="850" className="relative z-20">
                  <InstagramPhone
                    href="https://www.instagram.com/pallomaspala/"
                    src="/img/instas/IMG_3319.webp"
                    alt="Perfil do Instagram de Palloma Spala com 104 mil seguidores"
                    className="-rotate-[4deg] sm:-mr-6 sm:-translate-y-6 sm:-rotate-[7deg] lg:-mr-8 lg:-translate-y-7"
                  />
                </div>
                {/* Celular 2 — Agência Elevato (inclinado à direita, rebaixado em diagonal) */}
                <div data-aos="zoom-in-up" data-aos-delay="300" data-aos-duration="850" className="relative z-10">
                  <InstagramPhone
                    href="https://www.instagram.com/agenciaelevato/"
                    src="/img/instas/IMG_3316.webp"
                    alt="Perfil do Instagram da Agência Elevato Estratégia"
                    className="rotate-[4deg] sm:-ml-4 sm:translate-y-8 sm:rotate-[7deg] lg:-ml-6 lg:translate-y-9"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
