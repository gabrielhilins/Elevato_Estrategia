import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa6";
import { FiHome } from "react-icons/fi";

const CURRENT_YEAR = new Date().getFullYear();
const INSTAGRAM_URL = "https://www.instagram.com/agenciaelevato/";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
  description:
    "A página que você está procurando não existe ou foi movida. Volte para a página inicial da Elevato Estratégia.",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-canvas text-primary">
      {/* Fundo Grid Quadriculado (mesmo padrão do Hero, em Light e Dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,10,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,10,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_92%_78%_at_50%_45%,#000_45%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(247,247,245,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,247,245,0.055)_1px,transparent_1px)]" />
      </div>

      {/* Conteúdo central com marca d'água 404 */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-8 lg:px-10">
        <div className="relative flex w-full max-w-[1240px] flex-col items-center justify-center py-14 sm:py-20">
          {/* 404 gigante em marca d'água ao fundo */}
          <span
            aria-hidden="true"
            className="tnum pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[clamp(11.5rem,48vw,38rem)] font-bold leading-none tracking-[-0.045em] text-primary/[0.055] dark:text-primary/[0.06]"
          >
            404
          </span>

          {/* Bloco central em primeiro plano */}
          <div className="relative z-10 flex w-full max-w-[920px] flex-col items-center">
            <Link
              href="/"
              aria-label="Elevato Estratégia — ir para página inicial"
              className="mb-6 inline-flex items-center transition-transform duration-300 hover:scale-105 sm:mb-7"
            >
              <Image
                src="/img/marca/setinha.svg"
                alt="Elevato Estratégia"
                width={54}
                height={54}
                priority
                className="h-[46px] w-[46px] select-none object-contain sm:h-[54px] sm:w-[54px]"
              />
            </Link>

            <h1 className="whitespace-nowrap font-display text-[clamp(1.65rem,7.1vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-primary sm:text-[clamp(2.5rem,5.4vw,4.5rem)]">
              Página não encontrada
            </h1>

            <p className="mt-4 max-w-[540px] font-sans text-[0.9375rem] leading-[1.6] text-secondary sm:mt-5 sm:max-w-[620px] sm:text-[1.0625rem] lg:text-[1.125rem]">
              O endereço que você procurou não existe ou foi movido. Volte para
              a página inicial para continuar navegando.
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row">
              <Link
                href="/"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3 text-[0.875rem] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_10px_24px_-8px_rgba(108,43,255,0.48)] transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-px hover:bg-brand-hover hover:shadow-[0_14px_28px_-8px_rgba(108,43,255,0.58)] sm:w-auto sm:text-[0.9375rem]"
              >
                <FiHome
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5"
                />
                <span>Voltar para a página inicial</span>
              </Link>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-brand/35 px-6 py-3 text-[0.875rem] font-semibold leading-none tracking-[-0.01em] text-brand transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-px hover:border-brand hover:bg-brand/6 dark:border-brand-accent/45 dark:text-brand-lilac dark:hover:border-brand-accent dark:hover:bg-brand-accent/10 sm:w-auto sm:text-[0.9375rem]"
              >
                <FaInstagram aria-hidden="true" className="h-4 w-4" />
                <span>@agenciaelevato</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé minimalista centralizado */}
      <footer
        aria-label="Rodapé"
        className="relative z-10 w-full"
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-center px-5 py-6 sm:px-8 sm:py-7 lg:px-10">
          <p className="text-center font-sans text-[0.6875rem] leading-normal text-muted sm:text-[0.72rem]">
            © {CURRENT_YEAR} Agência de Marketing Elevato Estratégia LTDA. Todos
            os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
