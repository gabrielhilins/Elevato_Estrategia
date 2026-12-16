# GEMINI.md — Guia de Contexto e Engenharia (Elevato Estratégia)

> Contexto técnico consolidado do site oficial da **Elevato Estratégia** ([www.elevatoagencia.com.br](https://www.elevatoagencia.com.br/)), desenvolvido por **GGABS TECH & DESIGN** ([www.ggabstechdesign.com.br](https://www.ggabstechdesign.com.br)).
> Consulte sempre [`DESIGN.md`](DESIGN.md) para tokens visuais, paleta e direção estética, e `node_modules/next/dist/docs/` antes de alterar convenções do Next.js 16.

---

## 1. Visão Geral & Stack

- **Framework:** Next.js `16.4.6` (App Router + Turbopack)
- **UI:** React `19.3` + TypeScript `5` + Tailwind CSS `4.3` + Fonte principal `Manrope` (`next/font/google`)
- **Motion & Scroll:** `lenis` (`lenis/react`), `aos`, `motion`, `gsap`
- **Mapas & Gráficos:** `d3-geo`, `topojson-client`, `world-atlas`, Canvas 2D + SVG determinístico SSR (`RidgelineMountains`) e shader/gradiente (`Grainient`)
- **Rotas:** `/` (landing page principal), `/videos` (`app/videos/page.tsx` com `NavbarSecundario`, `AllVideosGrid` e `Footer` simplificado), `/contato` (`app/contato/page.tsx` com scrollbar isolada — barra branca sobre trilho roxo —, `ContatoForm`, `FooterContato` e envio via `app/api/contato/route.ts` usando `nodemailer` integrado ao **Resend** via SMTP, CRM Make via `CRM_WEBHOOK_URL` e Meta CAPI, além de `app/api/contato/rascunho/route.ts` para captura de leads parciais) e `/politica-de-privacidade` (`app/politica-de-privacidade/page.tsx` com `CookiePreferencesButton`).
- **Idioma da interface e comunicação:** Português do Brasil (`pt-BR`)

---

## 2. Ordem Oficial das Seções (`app/page.tsx`)

1. `Navbar` (`components/layout/Navbar.tsx`)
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
12. `Footer` (`components/layout/Footer.tsx`)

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
  - Botão `"Entre em contato"` usa `.btn-sheen` (efeito lâmina diagonal contínuo em `app/globals.css`, desativado em `prefers-reduced-motion`).
  - **Mobile (`< lg`):** sem menu hambúrguer; barra sempre com fundo glass fixo, exibindo apenas logo, ícone do Instagram, alternador de tema e botão `"Entre em contato"` ampliado para destaque de conversão.
  - **Rotas secundárias (`NavbarSecundario.tsx`):** botão Voltar à esquerda, `setinha.svg` centralizada, Instagram + alternador de tema à direita.
- **Preloader (`Preloader.tsx` & `data/preloader.ts`):**
  - `requiredPulses: 0` com `initialGraceMs: 140`: em conexões rápidas pula a pulsação de opacidade e encaixa direto na Logo 2; em redes lentas pulsa em ciclos inteiros (`1050ms`) até ser seguro abrir. Cortina de `138dvh` (`850ms`) com cauda degradê de `38dvh`.
- **Hero (`Hero.tsx` & `GradientText.tsx`):**
  - Sem logo acima do título; grid quadriculado + pauta quíntupla vertical à direita preservados.
  - Conteúdo do Hero renderizado sempre visível (`opacity-100`, sem tela vazia) sob a cortina do `Preloader`, executando apenas um micro-assentamento sutil (`translate-y-2.5 scale-[0.988] → translate-y-0 scale-100`) ao receber `elevato:preloader-reveal`, além de parallax leve no scroll e disparo de `elevato:hero-ready`. `GradientText` pré-calcula o gradiente `flow` no primeiro render (sem salto `linear → radial`).
  - **Mobile:** `h1` grande quebrando em 2 linhas (`"O próximo nível"` / `"começa aqui."`), voltando a 1 linha em `sm+`. Texto de apoio compacto com quebra controlada no mobile e linha única em `lg+`.
  - Botão principal de ação (`<Link href="/contato">Quero saber mais informações</Link>`) com gradiente roxo/magenta e círculo branco com `FiArrowUpRight` animada.
- **Vídeos (`Videos.tsx` & `app/videos/page.tsx`):**
  - Entrada escalonada 3D do centro para as laterais (sem `filter: blur()` na seção), preload restrito aos 5 posters visíveis com atualização única de estado e montagem dos `<video>` apenas após `hasEntered`.
  - Botão `"clique para ver em tela cheia"` **sem fundo** (`bg-transparent`), com `[transform:translateZ(0)]`, `drop-shadow` e `whitespace-nowrap`.
  - Botão `"Ver todos os vídeos"` abaixo do coverflow em estilo outline (texto roxo, sem fundo, apenas borda) levando para `/videos`.
- **Serviços (`Servicos.tsx` & `data/servicos.ts`):**
  - Seção `min-h-screen`, wrapper interno obrigatoriamente com `w-full`, sem traço vertical entre título e descrição nos cards, entregáveis 1 por linha com suporte a negrito (`**texto**`).
  - Drag customizado restrito a `pointerType === "mouse"` para preservar scroll touch nativo e `snap-mandatory` no mobile/tablet.
- **Resultados, Sobre & Onde Chegamos (`Resultados.tsx`, `Sobre.tsx`, `OndeChegamos.tsx`, `GlobePulse.tsx`):**
  - `Resultados`: sem bloco inferior de logo/ano.
  - `Sobre`: sem expansão dinâmica (`ScrollExpand` descontinuado) e sem zoom no hover das imagens (`MosaicPhoto`). Ocupa 100vw com respiro inicial onde o topo da foto da equipe (`Agência criativa cheia de vida.webp`) já desponta na primeira dobra.
    - **Desktop (`lg+`):** scroll horizontal cinematográfico em 4 atos dentro de container `lg:h-[410svh]` e palco sticky `100svh` com `w-[400vw]` (Painel 1: equipe panorâmica 100vw; Painel 2: mosaico arquitetônico com sala de estratégia, equipe reunida, `ambiente-3.webp` exibindo o manifesto *"Posicionamento vem antes da venda"* e salas executivas; Painel 3: lounge criativo `sede-3.webp` em tela cheia 100vw panorâmica, exibindo com nitidez tanto o letreiro neon Elevato quanto a parede *"Pense Fora da Caixa"*; Painel 4: detalhes audiovisuais e artísticos com coluna horizontal ampla 67vw para `sede-claquete-estante.webp` e `sede-obras-abstratas.webp` inteiras sem corte lateral nos quadros de arte, e coluna vertical 33vw com divisão assimétrica 40%/60% para `sede-entrada-vidro.webp` e `sede-detalhes-camera.webp` com foco `center 42%`, mantendo 100% visíveis as peças de xadrez no topo, os livros e a câmera Yashica na base).
    - **Mobile (`< lg`):** foto Hero da equipe 100vw, 2 pares proporcionais de salas e reuniões (`SOBRE_MOBILE_ROWS_TOP`), destaque do Lounge Criativo `sede-3.webp` em largura total 100vw com proporção panorâmica real `aspect-[16/10]`, trio vertical de equipamentos e portas executivas (`SOBRE_MOBILE_ROW_TRIO`), e dupla horizontal (`SOBRE_MOBILE_ROW_DUO`) com `sede-claquete-estante.webp` e `sede-obras-abstratas.webp` lado a lado com suas proporções reais (~1.5 e 1.55), eliminando qualquer corte lateral indesejado.
  - `OndeChegamos`: sem listeners de scroll (anéis orbitais estáticos), subtítulo *"Do Espírito Santo para o Mundo"* em itálico light (`font-light italic`). `GlobePulse` é **estático e interativo**: vista inicial já mostra todos os destinos marcados separadamente (`GLOBE_MARKERS`: Espírito Santo, Rio de Janeiro, Minas Gerais, Estados Unidos e Portugal — rótulos dos estados vizinhos saem para lados diferentes via `placement`) sem tour automático; arrastar gira (touch com `pan-y` para não travar o scroll), pinça / ctrl+roda / botões `+`, `−` e recentralizar (posicionados em linha abaixo do globo, sem texto explicativo) controlam o zoom, e tocar no rótulo aproxima o destino. O canvas só redesenha sob demanda (interação, tema, resize); pulsos e rótulos são DOM com animação CSS — nunca reintroduzir loop `rAF` contínuo.
- **Portfólio (`FeedsClientes.tsx` & `PortfolioDesign.tsx`):**
  - Linhas verticais laterais contínuas saindo de `FeedsClientes` (acima do dissolve basal) até os cards de `PortfolioDesign` (sem linha vertical no final de `PortfolioDesign`).
  - Em `FeedsClientes`, `FEED // 01 DE 31` e `DIREÇÃO VISUAL & CONTEÚDO` (sem seta) têm espaçamento lateral (`px-16`), apenas slides na janela `±2` do ativo montam `<Image>`, tela interna em `aspect-[9/16.2]` sem Home Bar artificial (os prints já trazem o indicador nativo do iOS) e `Dynamic Island` compacta para dar respiro aos ícones do topo.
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
  - Frase *"sabe como fazer isso."* em estilo marca-texto (`bg-brand text-white`); dois botões de ação (primário `<Link href="/contato">Quero contar minha história com vocês</Link>` + secundário Instagram outline roxo).
- **Footer (`Footer.tsx` & `FooterContato.tsx`):**
  - Sem borda superior (`border-t`) e sem linha vertical central; degradê condicional (branco → roxo no Light / preto → roxo no Dark), logos `Logo 2 light.svg` e `Logo 2 dark.svg`, `BackToTopButton`, copyright quebrado em 2 linhas, assinatura `DevelopedBy` da GGABS e props opcionais `hideGrid` e `backToHome` para rotas secundárias (em `/contato`, usa `FooterContato.tsx` sobre fundo roxo contínuo).

### 3.4 Organização de Dados & Arrays Estáticos (`data/`)
- **Regra obrigatória de separação de dados:** Sempre extrair arrays estáticos de opções, listas, catálogos, métricas ou conteúdos para arquivos TypeScript dedicados dentro de `data/` (ex.: `data/form.ts`, `data/servicos.ts`, `data/videos.ts`, `data/portfolio.ts`, `data/resultados.ts`, `data/depoimentos.ts`, `data/sobre.ts`, `data/onde-chegamos.ts`), importando-os nos componentes de UI em vez de declarar arrays longos diretamente nos arquivos `.tsx`.

### 3.5 Modais & Overlays (`ModalPortal` + Trava de Scroll)
- **Sempre renderizar via `ModalPortal`** (`components/ui/ModalPortal.tsx`, que encapsula `createPortal(..., document.body)`, `useModalScrollLock`, tecla `ESC` e backdrop) com `z-[90]` (ou superior), nunca inline dentro de seções ou containers que possuam `transform`, animações CSS (`contato-fade-up`), `filter` ou `overflow-hidden` — caso contrário, o `position: fixed` fica preso ao bloco pai em vez da viewport.
- **Trava real de scroll:** Sempre utilizar o hook compartilhado `useModalScrollLock` (`components/scroll/useModalScrollLock.ts`), que trava `html` e `body` (`overflow: hidden`, `overscroll-behavior: none`), compensa a largura da scrollbar e pausa/retoma o Lenis (`lenis?.stop()` / `lenis?.start()`). Em containers internos roláveis dentro do modal, adicionar `data-lenis-prevent` e `overscroll-contain`.
- **Entrada *smooth* e acessibilidade:** Todo modal deve ter transição suave de entrada/saída (`.modal-backdrop-in` / `.modal-card-in` ou transição `rAF` dupla com `cubic-bezier(0.22, 1, 0.36, 1)`), respeitar `prefers-reduced-motion`, fechar com `ESC` e ao clicar no backdrop.

### 3.6 Rastreamento, LGPD, Atribuição & CRM (`components/analytics/` & `app/api/contato/`)
- **Consentimento LGPD opt-in (`consent.ts`, `CookieBanner.tsx`, `TrackingScripts.tsx`):** banner de cookies (`z-[80]`, abaixo dos modais) com Aceitar/Recusar e reabertura via `CookiePreferencesButton` em `/politica-de-privacidade`. Meta Pixel, Google Tag Manager (`NEXT_PUBLIC_GTM_ID`), leitura de `_fbp`/`_fbc`, `trackMetaLead`/`generate_lead` e Meta CAPI só disparam após `"granted"`. Usar `useSyncExternalStore` (via `subscribeConsent`) para evitar `react-hooks/set-state-in-effect` no ESLint 9/React 19.
- **Atribuição (`AttributionCapture.tsx`, `attribution.ts`):** captura `utm_*`, `fbclid`, `gclid`, `gbraid`, `wbraid`, `landing_page` e `referrer` (`elevato_first_touch` por 90 dias + `elevato_last_touch`) e acompanha envios completos e parciais.
- **Conversões & Deduplicação (`meta-pixel.ts`, `_meta-capi.ts`, `route.ts`):** no envio completo do formulário, `trackMetaLead` dispara `Lead` no Pixel e `generate_lead` no `dataLayer` (usando `segmentoOutro` quando `segmento === "Outro"`), enquanto `_meta-capi.ts` envia `Lead` server-side com o mesmo `event_id` e SHA-256. Normalizar telefones prefixando `55` apenas quando houver `10` ou `11` dígitos (para não corromper números com DDD `55`).
- **Rascunho & Lead Parcial (`useContatoDraft.ts`, `app/api/contato/rascunho/route.ts`):** persiste no `localStorage` (7 dias) e envia lead parcial para e-mail e CRM após 180s de inatividade ou `pagehide`/unmount (se houver WhatsApp ou e-mail válido), com `atribuicao` e honeypot `website`, **sem** disparar eventos de conversão em anúncios.
- **CRM (`_crm.ts`) & Paralelismo (`route.ts`):** `sendToCrmWebhook` exige `CRM_WEBHOOK_URL` (sem URL hardcoded no código). Em `/api/contato`, e-mail, CRM e Meta CAPI executam em paralelo (`Promise.allSettled`), garantindo que falha no SMTP não perca o lead no CRM (retorna `502` apenas se ambos e-mail e CRM falharem).

---

## 4. SEO, GEO e Ativos Oficiais

- **Domínio canônico:** `https://www.elevatoagencia.com.br` (configurável via `NEXT_PUBLIC_SITE_URL`).
- **Title oficial:** `"Elevato Estratégia | Agência de marketing, posicionamento e conteúdo em Vitória (ES)"` na home e `template: "%s | Elevato Estratégia"` em `app/layout.tsx`, com `alternates.canonical` configurado individualmente em cada rota (`/`, `/contato`, `/videos`, `/politica-de-privacidade`) e `robots: { index: false, follow: true }` em `app/not-found.tsx`.
- **Ativos de Perfil, Favicon e Open Graph gerados a partir da versão Light em `public/img/marca/perfil/` (`perfil-elevato-light.svg` / `perfil-elevato-light.jpg`; pacote completo Light & Dark disponível em `public/img/marca/perfil/`):**
  - `public/favicon.ico` e `app/favicon.ico`: multi-resolução (`16×16`, `32×32`, `48×48`, `64×64`, `128×128`), circular com fundo quadriculado `#F7F7F5` e seta no gradiente oficial, com transparência fora do círculo.
  - `public/img/marca/favicon-rounded.png` (`512×512`) e `public/img/marca/apple-touch-icon.png` (`180×180`), circulares sem fundo externo.
  - `public/img/marca/og-elevato.jpg` (`1200×1200`, ~120 KB, sem espaços na URL, referenciada com `?v=2` em `app/layout.tsx`) para preview confiável no WhatsApp e redes sociais.
- **Dados estruturados, Crawl & GEO:** `JSON-LD` (`MarketingAgency`, `LocalBusiness`, `OfferCatalog`, `Review`, `WebSite` com `creator: GGABS TECH & DESIGN`) em `app/layout.tsx`, acompanhado de `app/robots.ts`, `app/sitemap.ts` (com `LAST_UPDATED` fixo) e `public/llms.txt`.

---

## 5. Verificação e Build

- Sempre validar alterações de código com:
  ```bash
  npx tsc --noEmit
  ```
- Para linting: `npm run lint`.
- `npm run build` baixa fontes do Google Fonts (`next/font/google`), exigindo acesso à rede durante o build de produção.
