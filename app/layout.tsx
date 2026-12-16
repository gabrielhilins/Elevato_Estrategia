import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { GoogleTagManager } from "@/components/analytics/GoogleTagManager";
import { AttributionCapture } from "@/components/analytics/AttributionCapture";
import { META_PIXEL_ID } from "@/components/analytics/meta-pixel";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-script";
import { SmoothScrollProvider } from "@/components/scroll/SmoothScrollProvider";
import { AOSProvider } from "@/components/scroll/AOSProvider";
import { SERVICES } from "@/data/servicos";
import { TESTIMONIALS } from "@/data/depoimentos";
import "aos/dist/aos.css";
import "lenis/dist/lenis.css";
import "./globals.css";

// Fonte principal: Manrope (variável).
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.elevatoagencia.com.br";

const OG_IMAGE_PATH = "/img/marca/og-elevato.jpg?v=2";
const SITE_DESCRIPTION =
  "Referência em produção de conteúdo, marketing, posicionamento e performance para redes sociais. Equipe própria e presencial em Vitória – ES atendendo Brasil, Estados Unidos e Portugal. +4.000 vídeos, +5.000 copies e +2.000 designs entregues sem terceirização.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#08080A" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Elevato Estratégia | Agência de marketing, posicionamento e conteúdo em Vitória (ES)",
    template: "%s | Elevato Estratégia",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Elevato Estratégia",
  category: "Marketing Digital e Comunicação Estratégica",
  keywords: [
    "Elevato Estratégia",
    "Agência Elevato",
    "agência de marketing digital em Vitória ES",
    "agência de marketing Espírito Santo",
    "produção de conteúdo para redes sociais",
    "gestão de redes sociais",
    "posicionamento de marca",
    "marketing posicionamento e performance",
    "branding e identidade visual",
    "naming e rebranding",
    "produção audiovisual",
    "vídeos para redes sociais",
    "vídeos institucionais",
    "cobertura de stories em tempo real",
    "planejamento estratégico de marketing",
    "inbound marketing",
    "criação de sites e landing pages",
    "automação de marketing",
    "Elevato Base",
    "Elevato Movimento",
    "Elevato Pulso",
    "Elevato Rota",
    "Elevato Tecnologia",
    "Palloma Spala",
    "Ivan Boone",
    "agência de marketing Rio de Janeiro",
    "agência de marketing Belo Horizonte",
    "agência de marketing Brasil Estados Unidos Portugal",
    "GGABS TECH & DESIGN",
  ],
  authors: [
    { name: "Elevato Estratégia", url: SITE_URL },
    { name: "GGABS TECH & DESIGN", url: "https://www.ggabstechdesign.com.br" },
  ],
  creator: "GGABS TECH & DESIGN (www.ggabstechdesign.com.br)",
  publisher: "Agência de Marketing Elevato Estratégia LTDA",
  // O canonical fica em cada página (app/page.tsx, app/contato/page.tsx...).
  // Declarado aqui, ele era herdado por todas as rotas e apontava tudo para a home.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/img/marca/favicon-rounded.png?v=3", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico?v=3"],
    apple: [
      { url: "/img/marca/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Elevato Estratégia",
    title: "Elevato Estratégia",
    description:
      "Marketing, posicionamento e performance. Referência em produção de conteúdo para as redes sociais de empresas de diversos segmentos em Vitória – ES, Brasil, EUA e Portugal.",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 1200,
        alt: "Elevato Estratégia",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Elevato Estratégia",
    description:
      "Marketing, posicionamento e performance. Referência em produção de conteúdo para redes sociais.",
    images: [OG_IMAGE_PATH],
  },
  other: {
    "developer": "GGABS TECH & DESIGN",
    "developer:url": "https://www.ggabstechdesign.com.br",
    "geo.region": "BR-ES",
    "geo.placename": "Vitória, Espírito Santo, Brasil",
    "geo.position": "-20.3194;-40.3378",
    ICBM: "-20.3194, -40.3378",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MarketingAgency", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Elevato Estratégia",
      legalName: "Agência de Marketing Elevato Estratégia LTDA",
      slogan: "Estratégia que move marcas adiante.",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      logo: `${SITE_URL}${OG_IMAGE_PATH}`,
      image: `${SITE_URL}${OG_IMAGE_PATH}`,
      telephone: "+55-27-98144-6677",
      address: {
        "@type": "PostalAddress",
        streetAddress: "R. Dionísio Rosendo, 155 - Centro",
        addressLocality: "Vitória",
        addressRegion: "ES",
        postalCode: "29010-100",
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -20.3194,
        longitude: -40.3378,
      },
      areaServed: [
        { "@type": "City", name: "Vitória" },
        { "@type": "State", name: "Espírito Santo" },
        { "@type": "State", name: "Rio de Janeiro" },
        { "@type": "City", name: "Belo Horizonte" },
        { "@type": "Country", name: "Brasil" },
        { "@type": "Country", name: "Estados Unidos" },
        { "@type": "Country", name: "Portugal" },
      ],
      founder: [
        {
          "@type": "Person",
          name: "Palloma Spala",
          jobTitle: "Cofundadora",
          sameAs: "https://www.instagram.com/pallomaspala/",
        },
        {
          "@type": "Person",
          name: "Ivan Boone",
          jobTitle: "Cofundador",
        },
      ],
      sameAs: [
        "https://www.instagram.com/agenciaelevato/",
        "https://www.instagram.com/pallomaspala/",
        "https://www.tiktok.com/@ageciaelevato",
        "https://www.linkedin.com/company/ag%C3%AAncia-de-marketing-elevato-estrat%C3%A9gia/",
      ],
      knowsAbout: [
        "Marketing Digital",
        "Posicionamento de Marca",
        "Produção de Conteúdo para Redes Sociais",
        "Gestão de Redes Sociais",
        "Branding e Identidade Visual",
        "Produção Audiovisual",
        "Inbound Marketing",
        "Planejamento Estratégico de Marketing",
        "Criação de Sites e Landing Pages",
        "Automação Digital",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Soluções Elevato Estratégia",
        itemListElement: SERVICES.map((service, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description.replace(/\*\*/g, ""),
          },
        })),
      },
      review: TESTIMONIALS.map((item) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: item.author,
          jobTitle: `${item.role} ${item.company}`,
        },
        reviewBody: item.quote,
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Elevato Estratégia",
      description: SITE_DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      creator: {
        "@type": "Organization",
        name: "GGABS TECH & DESIGN",
        url: "https://www.ggabstechdesign.com.br",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${manrope.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-primary font-sans antialiased">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`}
        </Script>
        <GoogleTagManager />
        <ThemeProvider>
          <SmoothScrollProvider>
            <AOSProvider />
            <Suspense fallback={null}>
              <MetaPixel />
              <AttributionCapture />
            </Suspense>
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
