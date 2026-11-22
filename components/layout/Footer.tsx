import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { FiArrowLeft, FiMapPin } from "react-icons/fi";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

const SOCIAL_LINKS = [
  {
    id: "instagram-elevato",
    name: "Instagram da Elevato",
    label: "@agenciaelevato",
    href: "https://www.instagram.com/agenciaelevato/",
    icon: FaInstagram,
    external: true,
  },
  {
    id: "instagram-palloma",
    name: "Instagram da Palloma Spala",
    label: "@pallomaspala",
    href: "https://www.instagram.com/pallomaspala/",
    icon: FaInstagram,
    external: true,
  },
  {
    id: "tiktok",
    name: "TikTok",
    label: "@ageciaelevato",
    href: "https://www.tiktok.com/@ageciaelevato",
    icon: FaTiktok,
    external: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    label: "Elevato Estratégia",
    href: "https://www.linkedin.com/company/ag%C3%AAncia-de-marketing-elevato-estrat%C3%A9gia/",
    icon: FaLinkedinIn,
    external: true,
  },
] as const;

const CONTACT_LINKS = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    label: "(27) 98144-6677",
    href: "https://wa.me/5527981446677",
    icon: FaWhatsapp,
    external: true,
  },
  {
    id: "maps",
    name: "Localização no Google Maps",
    label: "Localização",
    href: "https://maps.app.goo.gl/j5YwQMNDm2LPn3U49",
    icon: FiMapPin,
    external: true,
  },
] as const;

const BUTTON_CLASS =
  "inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-border-subtle bg-transparent px-3 font-sans text-[0.75rem] font-medium leading-none text-secondary transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:border-brand/45 hover:text-brand dark:border-white/14 dark:text-white/75 dark:hover:border-brand-accent/55 dark:hover:text-white";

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
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,10,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,10,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_92%_82%_at_50%_40%,#000_35%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(247,247,245,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,247,245,0.05)_1px,transparent_1px)]" />
        )}

        {/* Glow roxo/magenta adicional na base do degradê */}
        <div className="absolute inset-x-0 bottom-0 h-[220px] bg-gradient-to-t from-[#6C2BFF]/15 via-[#8A3FFC]/5 to-transparent blur-2xl dark:from-[#6C2BFF]/25 dark:via-[#8A3FFC]/10" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center px-4 text-center sm:px-8 lg:px-10">
        {/* 1. Logo e Slogan centralizados */}
        <div data-aos="fade-up" className="flex flex-col items-center">
          <Link
            href={backToHome ? "/" : "#hero"}
            aria-label="Elevato Estratégia — início"
            className="inline-flex items-center justify-center transition-opacity duration-200 hover:opacity-85"
          >
            <div className="hidden dark:block">
              <Image
                src="/img/marca/Logo 2 dark.svg"
                alt="Elevato Estratégia"
                width={220}
                height={62}
                className="h-8 w-auto select-none object-contain sm:h-9 lg:h-10"
              />
            </div>
            <div className="block dark:hidden">
              <Image
                src="/img/marca/Logo 2 light.svg"
                alt="Elevato Estratégia"
                width={220}
                height={62}
                className="h-8 w-auto select-none object-contain sm:h-9 lg:h-10"
              />
            </div>
          </Link>

          <p className="mt-2.5 max-w-xs font-sans text-[0.8125rem] font-light italic leading-[1.5] text-secondary sm:text-[0.84375rem]">
            Estratégia que move marcas adiante.
          </p>
        </div>

        {/* 2. Fileiras de botões: Redes sociais + Contato */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-7 flex w-full flex-col items-center gap-6 sm:mt-8"
        >
          {/* Fileira 1: Redes sociais */}
          <div className="flex w-full flex-col items-center gap-2.5">
            <span className="font-sans text-[0.75rem] font-medium tracking-[0.04em] text-muted">
              Redes sociais
            </span>
            <div
              aria-label="Redes sociais"
              className="grid w-full max-w-[380px] grid-cols-2 gap-2 sm:max-w-[740px] sm:grid-cols-4 sm:gap-2.5"
            >
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={`${item.name}: ${item.label}`}
                    title={item.name}
                    className={BUTTON_CLASS}
                  >
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Fileira 2: Contato */}
          <div className="flex w-full flex-col items-center gap-2.5">
            <span className="font-sans text-[0.75rem] font-medium tracking-[0.04em] text-muted">
              Contato
            </span>
            <div
              aria-label="Contato e localização"
              className="grid w-full max-w-[380px] grid-cols-2 gap-2 sm:gap-2.5"
            >
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={`${item.name}: ${item.label}`}
                    title={item.name}
                    className={BUTTON_CLASS}
                  >
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Copyright centralizado */}
        <p className="mt-7 font-sans text-[0.6875rem] leading-[1.55] text-muted sm:mt-8 sm:text-[0.75rem]">
          <span>© {CURRENT_YEAR} Agência de Marketing Elevato Estratégia LTDA. </span>
          <span className="mt-0.5 block sm:mt-0 sm:inline">Todos os direitos reservados.</span>
        </p>

        {/* 4. Voltar ao início centralizado */}
        <div className="mt-5 flex items-center justify-center sm:mt-6">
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
        </div>
      </div>
    </footer>
  );
}
