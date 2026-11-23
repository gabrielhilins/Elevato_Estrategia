# GEMINI.md — Guia de Contexto e Engenharia (Elevato Estratégia)

> Contexto técnico consolidado do site oficial da **Elevato Estratégia** ([www.elevatoagencia.com.br](https://www.elevatoagencia.com.br/)), desenvolvido por **GGABS TECH & DESIGN** ([www.ggabstechdesign.com.br](https://www.ggabstechdesign.com.br)).
> Consulte sempre [`DESIGN.md`](DESIGN.md) para tokens visuais, paleta e direção estética, e `node_modules/next/dist/docs/` antes de alterar convenções do Next.js 16.

---

## 1. Visão Geral & Stack

- **Framework:** Next.js `16.4.6` (App Router + Turbopack)
- **UI:** React `19.3` + TypeScript `5` + Tailwind CSS `4.3` + Fonte principal `Manrope` (`next/font/google`)
- **Motion & Scroll:** `lenis` (`lenis/react`), `aos`, `motion`, `gsap`
- **Mapas & Gráficos:** `d3-geo`, `topojson-client`, `world-atlas`, Canvas 2D + SVG determinístico SSR (`RidgelineMountains`) e shader/gradiente (`Grainient`)
- **Rotas:** `/` (landing page principal), `/videos` (`app/videos/page.tsx` com `NavbarSecundario`, `AllVideosGrid` e `Footer` simplificado) e `/contato` (`app/contato/page.tsx` com `NavbarSecundario`, `ContatoForm`, `FooterContato` e envio via `app/api/contato/route.ts` com `nodemailer`)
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
11. `CTA` (`components/sections/CTA.tsx` — unificado com Fundadores)
12. `Footer` (`components/sections/Footer.tsx`)

---

## 3. Decisões Arquiteturais & Regras para Evitar Regressões

### 3.1 Tema Light/Dark & View Transitions (`components/theme/ThemeProvider.tsx`)
- **Regra automática:** Light Mode das `06:00` às `17:59`, Dark Mode das `18:00` às `05:59`, com override manual persistido por período em `localStorage` e script anti-FOUC (`theme-script.ts`).
- **Transição unificada:** usa `document.startViewTransition` com callback **100% síncrona** (`applyThemeToDocument` + `flushSync(() => emitThemeChange())`) e `.finished.catch(() => {})` para cliques rápidos.
- **NUNCA** usar `await requestAnimationFrame(...)` dentro de `startViewTransition` — o navegador pausa `rAF` durante a espera da callback e gera `Runtime TimeoutError`.
- **NUNCA** reintroduzir `transition: background-color` individual em `body`/`header`/`section` na troca de tema — gradientes CSS (`from-canvas`) e `<canvas>` não acompanham `background-color`, causando glitch visual em 3 faixas entre Navbar, Hero e Vídeos.
- `RidgelineMountains.tsx` renderiza uma silhueta SVG determinística já no SSR (aparecendo em `0ms` junto com a Navbar) e usa `React.useLayoutEffect` no cliente para redesenhar o `<canvas>` sincronamente dentro do `flushSync`, com cache da geometria base (`baseTone` / `baseMk`) e suporte à prop `staticOnly` (atualmente ativa em `Hero.tsx` para teste).

### 3.2 Scroll Fluido (Lenis) & Animate On Scroll (AOS)
- **Lenis (`components/scroll/SmoothScrollProvider.tsx`):** `ReactLenis` com `root`, `autoRaf: true`, `lerp: 0.085`, `smoothWheel: true`, `anchors: true`, `autoToggle: true` e fallback para `prefers-reduced-motion: reduce`. Em `app/globals.css`, manter `html.lenis-smooth { scroll-behavior: auto !important; }`.
- **AOS (`components/scroll/AOSProvider.tsx`):** configurado com `once: false` e `mirror: true` (animações disparam sempre que o usuário rola descendo ou subindo). Tipagem declarada em `types/aos.d.ts`.
- **Regra de ouro do AOS:** nunca colocar `data-aos` no mesmo elemento que já depende de `transform` para `hover` ou rotação estática (ex.: cards de depoimento e celulares diagonais do CTA) — envolva em um container `<div>` pai. Em conteúdos paginados ou com abas (`PortfolioDesign.tsx`), sempre acionar `AOS.refresh()`.
- **Exceções intencionais:** `Hero`, `Videos` e `Resultados` possuem animações próprias (digitação sequencial, coverflow e count-up por `IntersectionObserver`) e não devem receber `data-aos` concorrente.

### 3.3 Regras Específicas de UI e Responsividade
- **Navbar (`Navbar.tsx`) e `NavbarSecundario.tsx`:**
  - Logo fixa em `setinha.svg` (sem sombra e sem alternar no scroll). Links sem sublinhado, hover roxo, na ordem oficial da página (`Serviços` → `Resultados` → `Sobre` → `Onde chegamos` → `Portfólio` → `Depoimentos`) com scroll spy contínuo via `requestAnimationFrame` (`TRACKED_SECTIONS`) destacando em roxo (`text-brand dark:text-brand-lilac`) a seção ativa. Instagram oficial: `https://www.instagram.com/agenciaelevato/`.
  - **Mobile (`< lg`):** sem menu hambúrguer; barra sempre com fundo glass fixo, exibindo apenas logo, ícone do Instagram, alternador de tema e botão `"Entre em contato"`.
  - **Rotas secundárias (`NavbarSecundario.tsx`):** botão Voltar à esquerda, `setinha.svg` centralizada, Instagram + alternador de tema à direita.
- **Hero (`Hero.tsx` & `GradientText.tsx`):**
  - Sem logo acima do título; grid quadriculado + pauta quíntupla vertical à direita preservados.
  - Entrada sincronizada pós-hidratação (`document.fonts.ready` com teto de `120ms` + `rAF`), usando `SmoothTypedText` (`.hero-type-char` / `.hero-type-word`) com hierarquia de velocidades: **título mais lento** (`58ms/52ms`), **subtítulo médio** (`22ms`) e **texto de apoio mais rápido** (`8ms`). `GradientText` pré-calcula o gradiente `flow` no primeiro render (sem salto `linear → radial`).
  - **Mobile:** `h1` grande quebrando em 2 linhas (`"O próximo nível"` / `"começa aqui."`), voltando a 1 linha em `sm+`. Texto de apoio compacto com quebra controlada no mobile e linha única em `lg+`.
  - Botão `"deslize para conhecer mais sobre a agência"` exibe a seta para baixo sem fundo circular.
- **Vídeos (`Videos.tsx` & `app/videos/page.tsx`):**
  - Entrada escalonada 3D do centro para as laterais (sem `filter: blur()` na seção), preload restrito aos 5 posters visíveis com atualização única de estado e montagem dos `<video>` apenas após `hasEntered`.
  - Botão `"clique para ver em tela cheia"` **sem fundo** (`bg-transparent`), com `[transform:translateZ(0)]`, `drop-shadow` e `whitespace-nowrap`.
  - Botão `"Ver todos os vídeos"` abaixo do coverflow em estilo outline (texto roxo, sem fundo, apenas borda) levando para `/videos`.
- **Serviços (`Servicos.tsx` & `data/servicos.ts`):**
  - Seção `min-h-screen`, wrapper interno obrigatoriamente com `w-full`, sem traço vertical entre título e descrição nos cards, entregáveis 1 por linha com suporte a negrito (`**texto**`).
  - Drag customizado restrito a `pointerType === "mouse"` para preservar scroll touch nativo e `snap-mandatory` no mobile/tablet.
- **Resultados, Sobre & Onde Chegamos (`Resultados.tsx`, `Sobre.tsx`, `OndeChegamos.tsx`, `GlobePulse.tsx`):**
  - `Resultados`: sem bloco inferior de logo/ano.
  - `Sobre`: sem expansão dinâmica (`ScrollExpand` descontinuado). Ocupa 100vw com respiro inicial onde o topo da foto da equipe (`Agência criativa cheia de vida.webp`) já desponta na primeira dobra.
    - **Desktop (`lg+`):** scroll horizontal cinematográfico em 3 atos dentro de container `lg:h-[310svh]` e palco sticky `100svh` com `w-[300vw]` (Painel 1: equipe panorâmica 100vw; Painel 2: mosaico arquitetônico com sala de estratégia, equipe reunida, `ambiente-3.webp` exibindo o manifesto *"Posicionamento vem antes da venda"* e salas executivas; Painel 3: lounge criativo `sede-3.webp` + grid 2×2 com detalhes audiovisuais: claquete, câmera analógica, quadros de arte e porta de vidro).
    - **Mobile (`< lg`):** foto Hero da equipe (`h-[68svh]`) seguida por grid contínuo e perfeitamente simétrico de 2 colunas (`grid-cols-2 gap-0`) com exatamente **10 fotos organizadas em 5 pares** (`SOBRE_MOBILE_GALLERY`), todas com `aspect-[4/3]`, garantindo zero células vazias ou lacunas em branco.
  - `OndeChegamos`: sem labels/pílulas de países, com subtítulo *"Do Espírito Santo para o Mundo"* em itálico light (`font-light italic`). `GlobePulse` cancela o `requestAnimationFrame` quando sai da viewport (`IntersectionObserver`) para evitar engasgos de scroll.
- **Portfólio (`FeedsClientes.tsx` & `PortfolioDesign.tsx`):**
  - Linhas verticais laterais contínuas saindo de `FeedsClientes` (acima do dissolve basal) até os cards de `PortfolioDesign` (sem linha vertical no final de `PortfolioDesign`).
  - Em `FeedsClientes`, `FEED // 01 DE 31` e `DIREÇÃO VISUAL & CONTEÚDO` (sem seta) têm espaçamento lateral (`px-16`), e apenas slides na janela `±2` do ativo montam `<Image>` para manter o scroll fluido.
  - Em `PortfolioDesign`:
    - Layout de **colagem editorial minimalista** (sem molduras pesadas de card, sem tags flutuantes coloridas sobrepostas e com cantos suavemente arredondados `rounded-2xl`).
    - Botão *"Ver mais"* expansível com estilo adaptativo ao tema (superfície translúcida com texto acessível e transição suave).
    - Limite responsivo na aba Artes: **4 cards no mobile** (`< 640px`) e **6 cards** em `>= 640px`.
    - Na aba **Identidade visual**: exibição focada exclusivamente nos cases principais (**Bubu** e **Matte Club**), estruturados rigorosamente na ordem: 1) Logo principal em destaque, 2) Paleta de cores à esquerda, e 3) Dois mockups de aplicação da marca.
- **Posicionamento (`Posicionamento.tsx`):**
  - Sem bordas superior/inferior e sem montanha; frase centralizada, leve e itálica, com quebra fluida no mobile e linha única em `sm+`, sobre `bg-canvas`.
- **CTA & Fundadores (`CTA.tsx`):**
  - **Seções unificadas em `CTA.tsx`:** composição visual integrada contendo o recorte fotográfico sem fundo dos fundadores Palloma Spala e Ivan Boone (`public/img/fundadores/fundadores-cutout.png`), a seta oficial da Elevato (`public/img/marca/setinha.svg`) ampliada ao fundo com opacidade suave (`opacity-25 dark:opacity-20`), e os dois celulares diagonais com os perfis do Instagram ladeando os fundadores.
  - Sem crachás ou textos redundantes com nomes dos fundadores sobrepostos à imagem.
  - Frase *"sabe como fazer isso."* em estilo marca-texto (`bg-brand text-white`); dois botões de ação (WhatsApp primário + Instagram outline roxo).
- **Footer (`Footer.tsx`):**
  - Sem borda superior (`border-t`) e sem linha vertical central; degradê condicional (branco → roxo no Light / preto → roxo no Dark), logos `Logo 2 light.svg` e `Logo 2 dark.svg`, copyright quebrado em 2 linhas, assinatura `DevelopedBy` da GGABS e props opcionais `hideGrid` e `backToHome` para rotas secundárias.

### 3.4 Organização de Dados & Arrays Estáticos (`data/`)
- **Regra obrigatória de separação de dados:** Sempre extrair arrays estáticos de opções, listas, catálogos, métricas ou conteúdos para arquivos TypeScript dedicados dentro de `data/` (ex.: `data/form.ts`, `data/servicos.ts`, `data/videos.ts`, `data/portfolio.ts`, `data/resultados.ts`, `data/depoimentos.ts`, `data/sobre.ts`, `data/onde-chegamos.ts`), importando-os nos componentes de UI em vez de declarar arrays longos diretamente nos arquivos `.tsx`.

---

## 4. SEO, GEO e Ativos Oficiais

- **Domínio canônico:** `https://www.elevatoagencia.com.br` (configurável via `NEXT_PUBLIC_SITE_URL`).
- **Title oficial:** `"Elevato Estratégia"`.
- **Ativos gerados via FFmpeg a partir de `public/img/marca/perfil.webp` (originalmente `perfil.jpg`):**
  - `public/favicon.ico` e `app/favicon.ico`: multi-resolução (`16×16`, `32×32`, `48×48`, `64×64`, `128×128`), circular e sem fundo branco.
  - `public/img/marca/favicon-rounded.png` (`512×512`) e `public/img/marca/apple-touch-icon.png` (`180×180`), circulares sem fundo branco.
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
