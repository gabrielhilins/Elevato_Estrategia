import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FooterContato } from "@/components/layout/FooterContato";
import { ContatoForm } from "@/components/sections/ContatoForm";

export const metadata: Metadata = {
  title: "Contato | Elevato Estratégia",
  description:
    "Preencha o diagnóstico estratégico da Elevato Estratégia e leve o posicionamento e o marketing da sua marca para o próximo nível.",
};

export default function ContatoPage() {
  return (
    <div className="on-night surface-night-violet grain relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden text-[#F7F7F5]">
      <style>{`
        html, body {
          background-color: #180731 !important;
        }
        ::-webkit-scrollbar-track,
        ::-webkit-scrollbar-corner {
          background: linear-gradient(180deg, #180731 0%, #2a1255 100%) !important;
        }
        ::-webkit-scrollbar-thumb {
          background: #f7f7f5 !important;
          border-radius: 9999px !important;
          border: 2px solid transparent !important;
          background-clip: padding-box !important;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #ffffff !important;
          border: 1.5px solid transparent !important;
          background-clip: padding-box !important;
        }
        ::-webkit-scrollbar-thumb:active {
          background: #e2dcf5 !important;
        }
        @supports not selector(::-webkit-scrollbar) {
          html {
            scrollbar-color: #f7f7f5 #240d4a !important;
          }
        }
      `}</style>
      {/* Atmosfera editorial: dot-grid + halos radiais roxo/magenta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
      >
        <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_38%,#000_20%,transparent_90%)]" />
        <div className="absolute -top-28 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-brand/28 blur-[130px]" />
        <div className="absolute top-[38%] -right-24 h-[420px] w-[420px] rounded-full bg-brand-magenta/18 blur-[120px]" />
        <div className="absolute bottom-10 -left-24 h-[380px] w-[380px] rounded-full bg-brand-accent/20 blur-[115px]" />
      </div>

      {/* 1. Logo branca centralizada no topo da rota /contato */}
      <header className="relative z-20 flex w-full items-center justify-center pt-7 pb-1 sm:pt-9 lg:pt-11">
        <Link
          href="/"
          aria-label="Elevato Estratégia — voltar para página inicial"
          className="group inline-flex items-center py-1 transition-transform duration-300 hover:scale-105"
        >
          <Image
            src="/img/marca/setinha branca.svg"
            alt="Elevato Estratégia"
            width={58}
            height={58}
            priority
            className="h-[44px] w-[44px] select-none object-contain transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[52px] sm:w-[52px] lg:h-[58px] lg:w-[58px]"
          />
        </Link>
      </header>

      {/* 2. Conteúdo principal: Título + Subtítulo + Formulário */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center px-4 pt-6 pb-16 sm:px-8 sm:pt-8 sm:pb-20 lg:px-10 lg:pt-10 lg:pb-24">
        <header className="mx-auto mb-10 flex w-full max-w-[940px] flex-col items-center text-center sm:mb-12">
          <h1
            style={{ animationDelay: "40ms" }}
            className="contato-fade-up font-display text-[clamp(1.75rem,1.25rem+2.5vw,3.15rem)] font-semibold italic leading-[1.08] tracking-[-0.035em] text-[#F7F7F5] sm:whitespace-nowrap"
          >
            Vamos{" "}
            <span className="bg-[linear-gradient(135deg,#D9C7FF_0%,#A855FF_52%,#C526FF_100%)] bg-clip-text text-transparent">
              elevar o nível
            </span>{" "}
            da sua marca?
          </h1>

          <p
            style={{ animationDelay: "140ms" }}
            className="contato-fade-up mt-3.5 max-w-[66ch] font-sans text-[0.8125rem] leading-[1.58] text-[var(--text-on-night-soft)] sm:text-[0.875rem] lg:max-w-[72ch] lg:text-[0.90625rem]"
          >
            Algumas perguntas rápidas abaixo para que nossos especialistas
            entendam o momento da sua empresa e preparem um atendimento
            direcionado.
          </p>
        </header>

        <div style={{ animationDelay: "240ms" }} className="contato-fade-up">
          <ContatoForm />
        </div>
      </main>

      {/* 3. Footer integrado no mesmo fundo da página */}
      <FooterContato />
    </div>
  );
}
