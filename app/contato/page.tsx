import type { Metadata } from "next";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { FiMail, FiMapPin } from "react-icons/fi";
import { Footer } from "@/components/layout/Footer";
import { NavbarSecundario } from "@/components/layout/NavbarSecundario";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Contato | Elevato Estratégia",
  description:
    "Entre em contato com a Elevato Estratégia. Converse diretamente com nossa equipe e leve o posicionamento da sua marca para o próximo nível.",
};

const WHATSAPP_URL =
  "https://wa.me/5527999999999?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20as%20solu%C3%A7%C3%B5es%20da%20Elevato%20Estrat%C3%A9gia.";
const INSTAGRAM_URL = "https://www.instagram.com/agenciaelevato/";

export default function ContatoPage() {
  return (
    <>
      <NavbarSecundario />
      <main className="relative flex min-h-[calc(100svh-80px)] flex-1 flex-col justify-center overflow-hidden bg-canvas py-16 sm:py-24">
        {/* Fundo sutil com grid quadriculado */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,10,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,10,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_50%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(247,247,245,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,247,245,0.05)_1px,transparent_1px)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <header className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <SectionTitle>Fale com a Elevato</SectionTitle>
            <p className="mt-4 font-sans text-[0.9375rem] leading-[1.6] text-secondary sm:text-[1.0625rem]">
              Estruturamos o posicionamento e o marketing estratégico da sua
              empresa. Escolha o canal de sua preferência para iniciar nossa conversa.
            </p>
          </header>

          {/* Cards de canais diretos de contato */}
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg dark:hover:border-brand-lilac/40 sm:p-8"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand-lilac">
                  <FaWhatsapp className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-primary">
                  WhatsApp Direto
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  Fale com nossos especialistas sobre as necessidades e objetivos da sua empresa.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-brand transition-colors group-hover:text-brand-hover dark:text-brand-lilac">
                Iniciar conversa ↗
              </span>
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg dark:hover:border-brand-lilac/40 sm:p-8"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand-lilac">
                  <FaInstagram className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-primary">
                  Instagram Oficial
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  Acompanhe nossos bastidores, rotina estratégica e produções audiovisuais.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-brand transition-colors group-hover:text-brand-hover dark:text-brand-lilac">
                @agenciaelevato ↗
              </span>
            </a>
          </div>

          {/* Dados institucionais complementares */}
          <div className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-6 text-center text-xs text-muted sm:text-sm">
            <span className="flex items-center gap-2">
              <FiMapPin className="text-brand dark:text-brand-lilac" />
              Vitória — Espírito Santo, Brasil
            </span>
            <span className="flex items-center gap-2">
              <FiMail className="text-brand dark:text-brand-lilac" />
              contato@elevatoagencia.com.br
            </span>
          </div>
        </div>
      </main>
      <Footer hideGrid backToHome />
    </>
  );
}
