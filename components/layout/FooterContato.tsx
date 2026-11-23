import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { FiArrowLeft, FiMapPin } from "react-icons/fi";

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
  "inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/14 bg-transparent px-3 font-sans text-[0.75rem] font-medium leading-none text-white/75 transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:border-brand-accent/65 hover:text-white";

const CURRENT_YEAR = new Date().getFullYear();

export function FooterContato() {
  return (
    <footer
      aria-label="Rodapé institucional"
      className="relative z-10 w-full bg-transparent pt-10 pb-10 text-[#F7F7F5] sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-14"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col items-center px-4 text-center sm:px-8 lg:px-10">
        {/* 1. Logo branca e Slogan centralizados */}
        <div data-aos="fade-up" className="flex flex-col items-center">
          <Link
            href="/"
            aria-label="Elevato Estratégia — início"
            className="inline-flex items-center justify-center transition-opacity duration-200 hover:opacity-85"
          >
            <Image
              src="/img/marca/Logo 2 dark.svg"
              alt="Elevato Estratégia"
              width={220}
              height={62}
              className="h-8 w-auto select-none object-contain sm:h-9 lg:h-10"
            />
          </Link>

          <p className="mt-2.5 max-w-xs font-sans text-[0.8125rem] font-light italic leading-[1.5] text-[var(--text-on-night-soft)] sm:text-[0.84375rem]">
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
            <span className="font-sans text-[0.75rem] font-medium tracking-[0.04em] text-white/55">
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
            <span className="font-sans text-[0.75rem] font-medium tracking-[0.04em] text-white/55">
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
        <p className="mt-7 font-sans text-[0.6875rem] leading-[1.55] text-white/55 sm:mt-8 sm:text-[0.75rem]">
          <span>© {CURRENT_YEAR} Agência de Marketing Elevato Estratégia LTDA. </span>
          <span className="mt-0.5 block sm:mt-0 sm:inline">
            Todos os direitos reservados.
          </span>
        </p>

        {/* 4. Voltar para página inicial */}
        <div className="mt-5 flex items-center justify-center sm:mt-6">
          <Link
            href="/"
            aria-label="Voltar para página inicial"
            className="group inline-flex cursor-pointer items-center gap-1.5 font-sans text-[0.8125rem] font-medium text-white/60 transition-colors duration-200 hover:text-white"
          >
            <FiArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-x-0.5"
            />
            <span>Voltar para página inicial</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
