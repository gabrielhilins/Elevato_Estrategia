import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { DevelopedBy } from "@/components/ui/DevelopedBy";

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  hideGrid?: boolean;
  backToHome?: boolean;
}

export function Footer({ hideGrid = false, backToHome = false }: FooterProps = {}) {
  return (
    <footer
      aria-label="Rodapé institucional"
      className={`${
        hideGrid ? "" : "grain after:opacity-[0.04]"
      } relative w-full overflow-x-clip bg-gradient-to-b from-[#F7F7F5] via-[#FAF7FF] to-[#6C2BFF]/22 pt-14 pb-10 text-primary sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14 dark:from-[#08080A] dark:via-[var(--night-900)] dark:to-[var(--violet-deep-b)] dark:text-[#F7F7F5]`}
    >
      {/* ==================== CAMADA ATMOSFÉRICA & GRID QUADRICULADO ==================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {!hideGrid && (
          <>
            {/* Fundo Grid Quadriculado com fade radial suave sobre o degradê */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,10,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,10,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_92%_82%_at_50%_40%,#000_35%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(247,247,245,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,247,245,0.05)_1px,transparent_1px)]" />
          </>
        )}

        {/* Glow roxo/magenta adicional na base do degradê */}
        <div className="absolute inset-x-0 bottom-0 h-[220px] bg-gradient-to-t from-[#6C2BFF]/15 via-[#8A3FFC]/5 to-transparent blur-2xl dark:from-[#6C2BFF]/25 dark:via-[#8A3FFC]/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* ========================================================
            PARTE SUPERIOR EM DOIS LADOS (ANTES DA DIVISÃO HORIZONTAL)
            Esquerda: Logo, Slogan e Copyright
            Direita: WhatsApp, Instagram e Localização
           ======================================================== */}
        <div className="relative flex flex-col items-center justify-between gap-10 pb-10 text-center sm:pb-12 md:flex-row md:items-end md:gap-12 md:text-left">
          {/* Lado Esquerdo: Logo, Slogan e Copyright */}
          <div
            data-aos="fade-up"
            className="flex flex-col items-center md:items-start"
          >
            <Link
              href={backToHome ? "/" : "#hero"}
              aria-label="Elevato Estratégia — início"
              className="inline-block transition-opacity duration-200 hover:opacity-85"
            >
              {/* Logo horizontal com setinha no degradê da marca (Dark e Light) */}
              <div className="hidden dark:block">
                <Image
                  src="/img/marca/Logo 2 dark.svg"
                  alt="Elevato Estratégia"
                  width={260}
                  height={74}
                  className="h-10 w-auto select-none object-contain sm:h-11 lg:h-12"
                />
              </div>
              <div className="block dark:hidden">
                <Image
                  src="/img/marca/Logo 2 light.svg"
                  alt="Elevato Estratégia"
                  width={260}
                  height={74}
                  className="h-10 w-auto select-none object-contain sm:h-11 lg:h-12"
                />
              </div>
            </Link>

            <p className="mt-4 max-w-xs font-sans text-[0.9375rem] font-light italic leading-[1.55] text-secondary">
              Estratégia que move marcas adiante.
            </p>

            <p className="mt-3.5 max-w-sm font-sans text-[0.6875rem] leading-normal text-muted sm:text-[0.72rem]">
              <span>© {CURRENT_YEAR} Agência de Marketing Elevato Estratégia LTDA.</span>
              <span className="block mt-0.5">Todos os direitos reservados.</span>
            </p>
          </div>

          {/* Lado Direito: WhatsApp, Instagram e Localização */}
          <ul
            data-aos="fade-up"
            data-aos-delay="120"
            className="flex flex-col items-center space-y-2.5 font-sans text-[0.875rem] leading-[1.6] text-secondary md:items-end md:text-right"
          >
            <li>
              <a
                href="https://wa.me/5527981446677"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors duration-200 hover:text-brand dark:hover:text-white hover:underline"
              >
                (27) 98144-6677
              </a>
            </li>

            <li>
              <a
                href="https://www.instagram.com/agenciaelevato/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors duration-200 hover:text-brand dark:hover:text-white hover:underline"
              >
                @agenciaelevato
              </a>
            </li>

            <li>
              <a
                href="https://maps.app.goo.gl/j5YwQMNDm2LPn3U49"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors duration-200 hover:text-brand dark:hover:text-white hover:underline"
              >
                R. Dionísio Rosendo, 155 - Centro, Vitória - ES, 29010-100
              </a>
            </li>
          </ul>
        </div>

        {/* ========================================================
            DIVISÃO HORIZONTAL + VOLTAR AO INÍCIO E DEVELOPED BY
           ======================================================== */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-brand/20 pt-6 sm:flex-row dark:border-white/12">
          {backToHome ? (
            <Link
              href="/"
              aria-label="Voltar para página inicial"
              className="group inline-flex cursor-pointer items-center gap-1.5 font-sans text-[0.8125rem] font-medium text-primary/50 transition-colors duration-200 hover:text-primary"
            >
              <FiArrowLeft
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-x-0.5"
              />
              <span>Voltar para página inicial</span>
            </Link>
          ) : (
            <BackToTopButton />
          )}

          <DevelopedBy />
        </div>
      </div>
    </footer>
  );
}
