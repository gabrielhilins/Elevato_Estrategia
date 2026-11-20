# GEMINI.md — Guia de Contexto e Engenharia (Elevato Estratégia)

> Contexto técnico consolidado do site oficial da **Elevato Estratégia** ([www.elevatoagencia.com.br](https://www.elevatoagencia.com.br/)), desenvolvido por **GGABS TECH & DESIGN** ([www.ggabstechdesign.com.br](https://www.ggabstechdesign.com.br)).
> Consulte sempre [`DESIGN.md`](DESIGN.md) para tokens visuais, paleta e direção estética, e `node_modules/next/dist/docs/` antes de alterar convenções do Next.js 16.

---

## 1. Visão Geral & Stack

- **Framework:** Next.js `16.4.6` (App Router + Turbopack)
- **UI:** React `19.3` + TypeScript `5` + Tailwind CSS `4.3`
- **Motion & Scroll:** `lenis` (`lenis/react`), `aos`, `motion`, `gsap`, `react-typed`
- **Mapas & Gráficos:** `d3-geo`, `topojson-client`, `world-atlas`, Canvas 2D (`RidgelineMountains`) e shader/gradiente (`Grainient`)
- **Idioma da interface e comunicação:** Português do Brasil (`pt-BR`)

---

## 2. Ordem Oficial das Seções (`app/page.tsx`)

1. `Navbar` (`components/sections/Navbar.tsx`)
2. `Hero` (`components/sections/Hero.tsx`)
3. `Videos` (`components/sections/Videos.tsx`)
4. `Servicos` (`components/sections/Servicos.tsx`)
5. `Resultados` (`components/sections/Resultados.tsx`)
6. `Sobre` (`components/sections/Sobre.tsx`)
7. `OndeChegamos` (`components/sections/OndeChegamos.tsx`)
8. `Portfolio` (`components/sections/Portfolio.tsx` → `FeedsClientes.tsx` + `PortfolioDesign.tsx`)
9. `Posicionamento` (`components/sections/Posicionamento.tsx`)
10. `Depoimentos` (`components/sections/Depoimentos.tsx`)
11. `CTA` (`components/sections/CTA.tsx`)
12. `Fundadores` (`components/sections/Fundadores.tsx`)
13. `Footer` (`components/sections/Footer.tsx`)

---

## 3. Decisões Arquiteturais & Regras para Evitar Regressões

### 3.1 Tema Light/Dark & View Transitions (`components/theme/ThemeProvider.tsx`)
- **Regra automática:** Light Mode das `06:00` às `17:59`, Dark Mode das `18:00` às `05:59`, com override manual persistido por período em `localStorage` e script anti-FOUC (`theme-script.ts`).
- **Transição unificada:** usa `document.startViewTransition` com callback **100% síncrona** (`applyThemeToDocument` + `flushSync(() => emitThemeChange())`) e `.finished.catch(() => {})` para cliques rápidos.
- **NUNCA** usar `await requestAnimationFrame(...)` dentro de `startViewTransition` — o navegador pausa `rAF` durante a espera da callback e gera `Runtime TimeoutError`.
- **NUNCA** reintroduzir `transition: background-color` individual em `body`/`header`/`section` na troca de tema — gradientes CSS (`from-canvas`) e `<canvas>` não acompanham `background-color`, causando glitch visual em 3 faixas entre Navbar, Hero e Vídeos.
- `RidgelineMountains.tsx` usa `useLayoutEffect` no cliente para redesenhar o `<canvas>` sincronamente dentro do `flushSync`.

### 3.2 Scroll Fluido (Lenis) & Animate On Scroll (AOS)
- **Lenis (`components/scroll/SmoothScrollProvider.tsx`):** `ReactLenis` com `root`, `autoRaf: true`, `lerp: 0.085`, `smoothWheel: true`, `anchors: true`, `autoToggle: true` e fallback para `prefers-reduced-motion: reduce`. Em `app/globals.css`, manter `html.lenis-smooth { scroll-behavior: auto !important; }`.
- **AOS (`components/scroll/AOSProvider.tsx`):** configurado com `once: false` e `mirror: true` (animações disparam sempre que o usuário rola descendo ou subindo). Tipagem declarada em `types/aos.d.ts`.
- **Regra de ouro do AOS:** nunca colocar `data-aos` no mesmo elemento que já depende de `transform` para `hover` ou rotação estática (ex.: cards de depoimento e celulares diagonais do CTA) — envolva em um container `<div>` pai. Em conteúdos paginados ou com abas (`PortfolioDesign.tsx`), sempre acionar `AOS.refresh()`.
- **Exceções intencionais:** `Hero`, `Videos` e `Resultados` possuem animações próprias (digitação sequencial, coverflow e count-up por `IntersectionObserver`) e não devem receber `data-aos` concorrente.

### 3.3 Regras Específicas de UI e Responsividade
- **Navbar (`Navbar.tsx`):**
  - Logo fixa em `setinha.svg` (sem sombra e sem alternar no scroll). Links sem sublinhado, hover roxo.
  - **Mobile (`< lg`):** sem menu hambúrguer; barra sempre com fundo glass fixo (sem lógica de scroll), exibindo apenas logo, ícone do Instagram, alternador de tema e botão `"Entre em contato"`.
- **Hero (`Hero.tsx`):**
  - Sem logo acima do título; grid quadriculado preservado.
  - **Mobile:** `h1` grande quebrando em 2 linhas (`"O próximo nível"` / `"começa aqui."`), voltando a 1 linha em `sm+`. Texto de apoio compacto com quebra controlada no mobile e linha única em `lg+`.
  - Botão `"conheça mais sobre a agência"` exibe a seta para baixo sem fundo circular.
- **Vídeos (`Videos.tsx`):**
  - Botão `"clique para ver em tela cheia"` usa `bg-[#08080A]/75`, `backdrop-blur-sm`, `[transform:translateZ(0)]` e `whitespace-nowrap` para impedir texto borrado por subpixel em GPUs mobile.
- **Serviços (`Servicos.tsx` & `data/servicos.ts`):**
  - Seção `min-h-screen`, wrapper interno obrigatoriamente com `w-full`, entregáveis 1 por linha com suporte a negrito (`**texto**`).
  - Drag customizado restrito a `pointerType === "mouse"` para preservar scroll touch nativo e `snap-mandatory` no mobile/tablet.
- **Portfólio (`PortfolioDesign.tsx`):**
  - Botões `Anterior` e `Próxima` sem fundo (apenas texto e ícone).
  - Limite responsivo por página na aba Artes: **4 cards no mobile** (`< 640px`) e **6 cards** em `>= 640px`.
- **Posicionamento (`Posicionamento.tsx`):**
  - Sem bordas superior/inferior; frase centralizada, leve e itálica, com quebra fluida no mobile e linha única em `sm+`.
- **CTA & Fundadores (`CTA.tsx`, `Fundadores.tsx`):**
  - Componentes separados. No CTA, `"sabe como fazer isso."` usa estilo marca-texto (`bg-brand text-white`); dois botões (WhatsApp + Instagram outline roxo); celulares diagonais sem pílulas `@` ou labels extras e com hover apenas em `translateY` no link interno.
- **Footer (`Footer.tsx`):**
  - Sem borda superior (`border-t`), degradê condicional (branco → roxo no Light / preto → roxo no Dark), logos `Logo 2 light.svg` e `Logo 2 dark.svg`, copyright quebrado em 2 linhas e assinatura `DevelopedBy` da GGABS.

---

## 4. SEO, GEO e Ativos Oficiais

- **Domínio canônico:** `https://www.elevatoagencia.com.br` (configurável via `NEXT_PUBLIC_SITE_URL`).
- **Title oficial:** `"Elevato Estratégia"`.
- **Ativos gerados via FFmpeg a partir de `public/img/marca/icone cor e fundo.png`:**
  - `public/favicon.ico` e `app/favicon.ico`: multi-resolução (`32×32`, `64×64`, `128×128`) com bordas arredondadas.
  - `public/img/marca/favicon-rounded.png` (`512×512`) e `public/img/marca/apple-touch-icon.png` (`180×180`).
  - `public/img/marca/og-elevato.jpg` (`1200×1200`, ~73 KB, sem espaços na URL) para preview confiável no WhatsApp e redes sociais.
- **Dados estruturados & Crawl:** `JSON-LD` (`MarketingAgency`, `LocalBusiness`, `OfferCatalog`, `Review`, `WebSite` com `creator: GGABS TECH & DESIGN`) em `app/layout.tsx`, acompanhado de `app/robots.ts` e `app/sitemap.ts`.

---

## 5. Verificação e Build

- Sempre validar alterações de código com:
  ```bash
  npx tsc --noEmit
  ```
- Para linting: `npm run lint`.
- `npm run build` baixa fontes do Google Fonts (`next/font/google`), exigindo acesso à rede durante o build de produção.
