# Elevato Estratégia — Website Institucional

[![Next.js](https://img.shields.io/badge/Next.js-16.4-08080A?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-6C2BFF?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-8A3FFC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-C526FF?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> **Estratégia que move marcas adiante.**  
> Site institucional oficial da **Agência de Marketing Elevato Estratégia LTDA**, localizada em Vitória – ES, com atuação no Brasil, Estados Unidos e Portugal.

🌐 **Produção:** [www.elevatoagencia.com.br](https://www.elevatoagencia.com.br/)  
🎨 **Projeto desenvolvido por:** [GGABS TECH & DESIGN](https://www.ggabstechdesign.com.br)

---

## Sobre o Projeto

A **Elevato Estratégia** é referência em produção de conteúdo, marketing, posicionamento e performance para redes sociais, operando com equipe própria e presencial — sem terceirização — com mais de **+4.000 vídeos**, **+5.000 copies** e **+2.000 designs** entregues.

Este site foi projetado sob medida com direção editorial de alto contraste, microinterações fluidas, performance otimizada e arquitetura preparada para **SEO** e **GEO (Generative Engine Optimization)**.

---

## Principais Destaques Técnicos

- **Sistema de Tema Inteligente (Light / Dark):** alternância automática baseada no horário local (Claro das 06h às 17h59 / Escuro das 18h às 05h59) com override manual persistido por período e transição unificada via **View Transitions API** (crossfade via GPU sem desalinhamento entre `<canvas>`, gradientes e seções).
- **Scroll Fluido com Lenis:** rolagem suave com `ReactLenis`, suporte nativo a âncoras (`#servicos`, `#sobre`, `#portfolio`, `#contato`), pausa automática em modais (`autoToggle`) e respeito a `prefers-reduced-motion`.
- **Animate On Scroll (AOS) Contínuo:** entradas e saídas coreografadas (`fade`, `zoom`, `flip`) em toda a navegação (`once: false`, `mirror: true`), sincronizadas dinamicamente com troca de abas e paginação.
- **Experiências Interativas Customizadas:**
  - **Montanhas Procedurais em Dither (`RidgelineMountains`):** renderização em `<canvas>` 2D sincronizada com Light/Dark Mode e parallax suave.
  - **Coverflow 3D de Vídeos (`Videos` + `VideoModal`):** carrossel interativo com arraste por toque/mouse e reprodução em tela cheia via Portal.
  - **Galeria Arquitetônica da Sede (`Sobre`):** apresentação da infraestrutura e do manifesto da agência com scroll horizontal cinematográfico em 3 atos no desktop (`lg+`) e mosaico simétrico contínuo de 10 fotografias (5 pares uniformes) no mobile.
  - **Globo Geográfico Interativo (`GlobePulse`):** projeção ortográfica em `d3-geo` + `topojson-client` + `world-atlas` destacando Espírito Santo, Rio de Janeiro, Belo Horizonte, Estados Unidos e Portugal.
  - **Portfólio Interativo:** carrossel de feeds em mockup de iPhone com swipe nativo e grade de design (colagem editorial minimalista de artes por nicho + identidade visual estruturada para Bubu e Matte Club) com paginação responsiva (4 cards no mobile / 6 no desktop).
- **SEO & GEO Completos:**
  - Metadados enriquecidos, `metadataBase`, canonical e tags geográficas (`BR-ES`, Vitória – ES).
  - Preview otimizado para WhatsApp, Instagram, LinkedIn e X/Twitter (`og:image` em `1200×1200` leve e sem espaços na URL).
  - Favicon multi-resolução arredondado (`32×32`, `64×64`, `128×128`) + Apple Touch Icon gerados via FFmpeg.
  - Dados estruturados **Schema.org JSON-LD (`@graph`)** com `MarketingAgency`, `LocalBusiness`, `OfferCatalog` (5 soluções), `Review` (depoimentos reais) e `WebSite`.
  - Rotas dinâmicas [`app/robots.ts`](app/robots.ts) e [`app/sitemap.ts`](app/sitemap.ts).

---

## Arquitetura das Seções

| Ordem | Seção | Arquivo | Descrição |
| :---: | :--- | :--- | :--- |
| 00 | **Navbar** | `components/sections/Navbar.tsx` | Navegação principal flutuante em Liquid Glass, tema Light/Dark e CTA de contato |
| 01 | **Hero** | `components/sections/Hero.tsx` | Headline tipográfica sequencial, montanhas em dither e grade editorial |
| 02 | **Vídeos** | `components/sections/Videos.tsx` | Coverflow 3D de produções audiovisuais com player modal em tela cheia |
| 03 | **Serviços** | `components/sections/Servicos.tsx` | Carrossel responsivo com as 5 soluções: *Base, Movimento, Pulso, Rota e Tecnologia* |
| 04 | **Resultados** | `components/sections/Resultados.tsx` | Fundo shader `Grainient` e contagem animada (+4.000 vídeos, +5.000 copies, +2.000 designs) |
| 05 | **Sobre Nós** | `components/sections/Sobre.tsx` | Apresentação institucional com galeria horizontal em 3 atos (desktop) e mosaico de 5 pares (mobile) da sede em Vitória – ES |
| 06 | **Onde Chegamos** | `components/sections/OndeChegamos.tsx` | Globo interativo destacando atuação nacional e internacional |
| 07 | **Portfólio** | `components/sections/Portfolio.tsx` | Feeds de clientes no mockup de celular + grade de colagem editorial de Artes e Identidade Visual |
| 08 | **Posicionamento** | `components/sections/Posicionamento.tsx` | Faixa editorial de impacto visual sobre o posicionamento de marca |
| 09 | **Depoimentos** | `components/sections/Depoimentos.tsx` | Provas sociais reais de clientes atendidos pela agência |
| 10 | **CTA & Fundadores** | `components/sections/CTA.tsx` | Bloco unificado de conversão com retrato recortado dos fundadores (Palloma e Ivan), seta Elevato ao fundo e telas do Instagram |
| 11 | **Footer** | `components/sections/Footer.tsx` | Identidade da marca, contatos, endereço, botão voltar ao topo e assinatura GGABS |

---

## Stack Tecnológica

- **Framework:** [Next.js 16.4](https://nextjs.org/) (App Router + Turbopack)
- **Biblioteca UI:** [React 19.3](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS 4.3](https://tailwindcss.com/) + CSS Design Tokens (`DESIGN.md` / `app/globals.css`)
- **Tipografia:** Manrope (variável) via `next/font/google`
- **Motion & Scroll:** [Lenis](https://lenis.darkroom.engineering/), [AOS](https://michalsnik.github.io/aos/), [Motion](https://motion.dev/), [GSAP](https://gsap.com/)
- **Visualização Geográfica:** `d3-geo`, `topojson-client`, `world-atlas`
- **Ícones:** `react-icons` (`Fi*` / `FaInstagram`)

---

## Estrutura de Pastas

```text
agencia_elevato/
├── app/
│   ├── favicon.ico          # Favicon multi-resolução arredondado
│   ├── globals.css          # Tokens semânticos (Light/Dark), Liquid Glass e estilos globais
│   ├── layout.tsx           # RootLayout, fonte Manrope, providers, SEO/GEO e JSON-LD
│   ├── page.tsx             # Composição completa da landing page
│   ├── videos/page.tsx      # Página dedicada com todos os vídeos (NavbarSecundario + AllVideosGrid)
│   ├── robots.ts            # Regras de indexação (/robots.txt)
│   └── sitemap.ts           # Mapa do site (/sitemap.xml)
├── components/
│   ├── scroll/              # SmoothScrollProvider (Lenis) e AOSProvider
│   ├── sections/            # Seções da página, NavbarSecundario, AllVideosGrid e portfólio
│   ├── theme/               # ThemeProvider (View Transitions) e script anti-FOUC
│   └── ui/                  # Componentes visuais (RidgelineMountains, GlobePulse, Grainient, ScrollExpand...)
├── data/                    # Conteúdos estruturados (serviços, portfólio, vídeos, depoimentos, mapa...)
├── public/
│   ├── img/                 # Identidade visual, OG image, sede, portfólio, fundadores e feedbacks
│   └── favicon.ico          # Favicon público
├── types/                   # Declarações TypeScript auxiliares (ex: aos.d.ts)
└── DESIGN.md                # Diretrizes de design system da Elevato Estratégia
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js** `20+`
- **npm** (ou gerenciador equivalente)

### Instalação e desenvolvimento

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento (Turbopack)
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts disponíveis

```bash
npm run dev          # Servidor local com hot reload
npm run build        # Build otimizado de produção
npm run start        # Executa o build de produção
npm run lint         # Verificação ESLint
npx tsc --noEmit     # Checagem estática de tipos TypeScript
```

### Variáveis de ambiente (opcional)

O domínio padrão já está configurado para `https://www.elevatoagencia.com.br`. Caso precise sobrescrever em ambientes de preview/staging:

```env
NEXT_PUBLIC_SITE_URL=https://www.elevatoagencia.com.br
```

---

## Créditos e Contato

- **Cliente:** Agência de Marketing Elevato Estratégia LTDA — Vitória, ES  
  - Site: [www.elevatoagencia.com.br](https://www.elevatoagencia.com.br/)  
  - Instagram: [@agenciaelevato](https://www.instagram.com/agenciaelevato/)  
  - Endereço: R. Dionísio Rosendo, 155 - Centro, Vitória - ES, 29010-100
- **Design & Desenvolvimento:** **GGABS TECH & DESIGN** — [www.ggabstechdesign.com.br](https://www.ggabstechdesign.com.br)
