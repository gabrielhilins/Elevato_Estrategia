# DESIGN.md — Elevato Estratégia (Landing Page Oficial)

> **Fonte Única de Verdade (Single Source of Truth)** para identidade visual, tokens de design, sistema de temas automático, responsividade, linguagem gráfica e arquitetura de seções da landing page oficial da agência **ELEVATO (Elevato Estratégia)**.
>
> **Base visual:** [Moodboard.png](public/img/marca/Moodboard.png) (Versão 1.0), ativos oficiais em `public/img/marca/` e peças editoriais de referência em `public/img/marca/inspiracoes/`.

---

## 1. Essência da Marca & Direção Visual

### 1.1 Posicionamento
A **Elevato Estratégia** é uma agência de marketing digital e comunicação estratégica (com sede em Vitória – ES) focada em **posicionamento de marca, presença digital, conteúdo audiovisual, design/web e performance (tráfego pago)**. Seu diferencial está na união entre **estratégia, talento humano, direção criativa e resultados mensuráveis**.

**Assinaturas & Pilares Verbais (extraídos do Moodboard):**
- **Tagline principal:** *"Estratégia que move marcas adiante."*
- **Sub-assinaturas:** *"Ideias que apontam resultados."* · *"Direção criativa para marcas em movimento."* · *"Mais longe sempre."* · *"Transformar marcas. Impulsionar pessoas."* · *"Conteúdo real. Estratégico. Em movimento."*
- **Tríades e pilares editoriais:** `ESTRATÉGIA · PESSOAS · IDEIAS · RESULTADOS` | `PESSOAS · PROCESSOS · RESULTADOS` | `ESTRATÉGIA · RELACIONAMENTO · RESULTADOS`.

### 1.2 Atmosfera & Diretrizes-Chave do Moodboard
1. **Alternância intencional entre claro e escuro:** O ritmo visual equilibra superfícies claras frias (`#F7F7F5`) e escuras profundas (`#08080A`), reforçado pelo sistema automático de tema por horário e por blocos estratégicos de alto contraste.
2. **Roxo como acento estratégico, nunca em excesso:** Os tons de roxo (`#6C2BFF`), violeta (`#8A3FFC`) e magenta (`#C526FF`) atuam como energia, vetor direcional e foco (CTAs, destaques, indicadores, halos suaves e toque no *liquid glass*). A base estrutural é majoritariamente neutra e limpa.
3. **Tipografia refinada e editorial com respiro (Manrope, família única):** Escalas controladas e sofisticadas, sem títulos inflados ou sufocados. Hierarquia nítida, contraste de pesos (incluindo itálico light em subtítulos editoriais e semibold itálico em lockups), `tabular-nums` em métricas e generoso espaço negativo (*whitespace*).
4. **Fotografia real de pessoas como protagonista:** Uso de retratos reais, cenas autênticas de equipe, reuniões e bastidores em luz editorial/cinematográfica (ou P&B arquitetônico de alto contraste em cases). Evitar imagens genéricas artificiais.
5. **A seta (`↗`) como linguagem visual:** O símbolo diagonal ascendente a 45° — integrado ao "a" do logotipo *Elevato* — permeia toda a interface (ícones, cortes diagonais, cantoneiras, microinterações e direção de animações).
6. **Composições modernas, geométricas e editoriais:** Grids limpos, alinhamentos rigorosos, linhas finas (`1px`), *dot grids*, arcos orbitais luminosos e textura sutil (*film grain*) em áreas escuras.

---

## 2. Inventário de Ativos Oficiais da Marca

| Arquivo | Caminho | Aplicação Recomendada |
| :--- | :--- | :--- |
| **Moodboard Oficial** | `public/img/marca/Moodboard.webp` | Referência normativa de identidade visual |
| **Logo Empilhada (Branca)** | `public/img/marca/Logo 1.webp` | Dark Mode (splash, apresentações verticais) |
| **Logo Horizontal (Light / Dark)** | `public/img/marca/Logo 2 light.svg` · `Logo 2 dark.svg` | Footer e assinaturas horizontais adaptadas por tema |
| **Ícone Seta Oficial (Gradiente)** | `public/img/marca/setinha.svg` | Navbar principal, `NavbarSecundario` e composição do `CTA` |
| **Ícone Seta Monocromático** | `public/img/marca/setinha branca.svg` · `setinha preta.svg` | Rota `/contato` (topo e e-mail via CID), marcas d'água e contraste sobre fundos sólidos |
| **Pacote Perfil & Avatares (Light / Dark)** | `public/img/marca/perfil/` | Avatares sociais (`1080×1080` Instagram, `512×512` circular, `.svg` master) com estética quadriculada do Hero |
| **OG Image Oficial** | `public/img/marca/og-elevato.jpg` | Preview de links (`1200×1200`, versão Light quadriculada) para WhatsApp e redes sociais |
| **Favicon & Apple Touch Icon** | `public/img/marca/favicon-rounded.png` · `apple-touch-icon.png` | Ícone do site (`512×512` / `180×180` circular, versão Light quadriculada) |

> **Regra de adaptação da Logo por Tema:** Os PNGs `Logo 1.png` e `Logo 2.png` possuem tipografia branca (uso direto em Dark Mode). Para o **Light Mode**, utilizar versão adaptada com tipografia em `#08080A` (Preto Profundo) preservando a seta (`↗`) no gradiente oficial (`#C526FF → #8A3FFC → #6C2BFF`), ou filtro/SVG vetorial equivalente para garantir nitidez retina em ambos os temas.

---

## 3. Tokens de Design

### 3.1 Paleta Base Oficial (Extraída do Moodboard)

| Nome no Moodboard | Hex | RGB | Papel Principal |
| :--- | :--- | :--- | :--- |
| **Preto Profundo** | `#08080A` | `8, 8, 10` | Canvas principal Dark Mode / Tipografia primária Light Mode |
| **Grafite** | `#17171C` | `23, 23, 28` | Superfícies elevadas Dark Mode / Texto denso secundário |
| **Branco Frio** | `#F7F7F5` | `247, 247, 245` | Canvas principal Light Mode / Tipografia primária Dark Mode |
| **Cinza Gelo** | `#E8E8EA` | `232, 232, 234` | Superfícies secundárias Light Mode / Divisores claros |
| **Cinza Médio** | `#8A8A92` | `138, 138, 146` | Metadados, labels, texto secundário Dark Mode, ícones inativos |
| **Roxo Elevato** | `#6C2BFF` | `108, 43, 255` | Cor primária de marca, CTAs, foco, links ativos, acentos |
| **Violeta Elétrico** | `#8A3FFC` | `138, 63, 252` | Hover states, destaque luminoso em Dark Mode, meio de gradiente |
| **Lilás Claro** | `#D9C7FF` | `217, 199, 255` | Tinta suave em Dark Mode, refração *liquid glass*, badges leves |
| **Magenta de Acento** | `#C526FF` | `197, 38, 255` | Ponta energética do gradiente da seta e micro-glows pontuais |

### 3.2 Tokens Semânticos — Light Mode vs. Dark Mode

> **Atenção à Acessibilidade (WCAG 2.1 AA+):** O `#8A8A92` (Cinza Médio) possui contraste ~5.8:1 sobre `#08080A` (aprovado AA em Dark Mode), porém ~3.25:1 sobre `#F7F7F5`. Por isso, no Light Mode utilizamos um derivado grafite acessível (`#54545E`, contraste ~7.2:1) para textos secundários corridos, reservando `#8A8A92` para bordas, micro-detalhes gráficos e placeholders.

| Token Semântico (`CSS Var`) | Light Mode (`06:00–17:59`) | Dark Mode (`18:00–05:59`) | Uso |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F7F7F5` | `#08080A` | Fundo principal da página |
| `--bg-surface` | `#FFFFFF` | `#111115` | Cards sólidos, painéis elevados |
| `--bg-surface-alt` | `#E8E8EA` | `#17171C` | Seções alternadas, blocos de apoio |
| `--bg-surface-elevated` | `#FFFFFF` | `#1E1E26` | Modais sólidos, popovers, dropdowns |
| `--text-primary` | `#08080A` | `#F7F7F5` | Títulos, destaques e corpo principal |
| `--text-secondary` | `#54545E` | `#A4A4AE` | Parágrafos de apoio e subtítulos |
| `--text-muted` | `#74747E` | `#8A8A92` | Captions, datas, labels em caixa alta |
| `--text-on-brand` | `#F7F7F5` | `#F7F7F5` | Texto sobre `#6C2BFF` ou gradientes roxos |
| `--border-subtle` | `rgba(8, 8, 10, 0.08)` | `rgba(247, 247, 245, 0.09)` | Divisores, bordas padrão de cards |
| `--border-strong` | `rgba(8, 8, 10, 0.16)` | `rgba(247, 247, 245, 0.18)` | Inputs, contornos enfatizados |
| `--border-brand` | `rgba(108, 43, 255, 0.28)` | `rgba(138, 63, 252, 0.40)` | Bordas ativas, foco e cards destacados |
| `--brand-primary` | `#6C2BFF` | `#6C2BFF` | CTA principal, acento estrutural |
| `--brand-hover` | `#581EE6` | `#8A3FFC` | Estado `:hover` de ações primárias |
| `--brand-accent` | `#8A3FFC` | `#8A3FFC` | Ícones de destaque, sublinhados, linhas diagonais |
| `--brand-magenta` | `#C526FF` | `#C526FF` | Ponta de gradiente e micro-brilho |
| `--brand-soft` | `rgba(108, 43, 255, 0.08)` | `rgba(108, 43, 255, 0.16)` | Fundos de pills, tags e ícones |
| `--brand-lilac` | `#6C2BFF` | `#D9C7FF` | Texto/ícone em destaque suave sobre `--brand-soft` |
| `--focus-ring` | `#6C2BFF` | `#D9C7FF` | Anel de foco acessível (`outline-offset: 2px`) |

### 3.3 Gradientes & Atmosfera Luminosa
- **Gradiente Assinatura (Seta & Destaque):**
  ```css
  --gradient-brand: linear-gradient(135deg, #C526FF 0%, #8A3FFC 45%, #6C2BFF 100%);
  ```
- **Gradiente Estratégico Escuro (Cards de impacto / Hero Dark / Posicionamento):**
  ```css
  --gradient-strategic-dark: linear-gradient(135deg, #08080A 0%, #17171C 45%, rgba(108, 43, 255, 0.42) 100%);
  ```
- **Glow Radial Ambiente (uso sutil atrás de Hero, Coverflow e CTA):**
  - *Light Mode:* `radial-gradient(circle, rgba(108, 43, 255, 0.11) 0%, rgba(197, 38, 255, 0.05) 40%, transparent 72%)`
  - *Dark Mode:* `radial-gradient(circle, rgba(108, 43, 255, 0.28) 0%, rgba(197, 38, 255, 0.14) 40%, transparent 72%)`
- **Textura de Ruído (*Film Grain*):** Overlay SVG/PNG sutil sobre fundos escuros e gradientes estratégicos com opacidade entre `0.025` e `0.04` (`pointer-events: none`).

---

### 3.4 Superfícies, Ritmo de Seções e Linguagem Editorial (`inspiracoes/`)

**Acento tipográfico `--brand-vivid`** (`#8E24F5` Light · `#A54DFF` Dark · `#A855FF` em superfícies Noite): roxo vivo amostrado dos criativos em `public/img/marca/inspiracoes/`, usado **apenas em texto** (itálico de ênfase, lockup `ELEVATO` em Serviços e nomes em Fundadores). O roxo de ação continua `--brand-primary` (`#6C2BFF`).

**Superfícies:**

| Superfície | Light | Dark | Classe / Token |
| :--- | :--- | :--- | :--- |
| **S0 Canvas** | `#F7F7F5` | `#08080A` | `bg-canvas` (`--bg-canvas`) |
| **S1 Névoa** | `#EDEDEF` | `#0E0A19` | `bg-canvas-alt` (`--bg-canvas-alt`) |
| **S-Tint (Onde Chegamos)** | `#F2EFF9` | `#0B0914` | `bg-canvas-tint` (`--bg-canvas-tint`) |
| **S-Lilac (CTA)** | `#F3EFFA` | `#0D0A18` | `bg-canvas-lilac` (`--bg-canvas-lilac`) |
| **N-Haze (Resultados)** | igual nos dois temas | igual | `--surface-night-haze` / `RESULTADOS_GRAINIENT_COLORS` (`#05030A → #6A549C`) |
| **N-Violet (Posicionamento, card do CTA e base do Footer no Dark)** | igual nos dois temas | igual | `--surface-night-violet`, `--violet-deep-a/b` |

Paleta Noite (amostrada dos criativos): `--night-950 #07050E` · `--night-900 #120E22` · `--night-800 #1D1738` · `--night-700 #2B2150` · `--night-600 #3C2D6B` · `--night-500 #53438A` · `--haze #6A549C` · `--haze-light #A89BBA` · `--text-on-night-soft #C0AFD1`.

**Sequência oficial de superfícies:** Hero S0 → Vídeos S0 (dissolve inferior para S1) → **Serviços S1** → **Resultados N-Haze** (com filete especular superior) → Sobre S0 → **Onde Chegamos S-Tint** (divisor curvo orbital na base para S0) → Feeds de Clientes S0 (dissolve basal para S1) → **Portfólio Design S1** → **Posicionamento N-Violet** (transições suaves com as seções vizinhas) → Depoimentos S0 → **CTA S-Lilac** (card N-Violet com fundadores integrados à seta oficial e telas do Instagram) → Footer (degradê condicional sem `border-t`).

**Utilitários (`@layer components`):** `.t-h2`, `.t-em`, `.t-lockup`, `.t-meta`, `.tnum`, `.on-night`, `.surface-night-haze`, `.surface-night-violet`, `.grain` (ruído sutil), `.bridge-top` (dissolve do canvas para a superfície Noite).

**Elementos arquitetônicos e refinos derivados de `public/img/marca/inspiracoes/`:**
- **Pauta Quíntupla vertical de 1px (`Hero`, `Serviços`, `CTA`):** 5 linhas verticais finas com fade vertical no terço direito do container (`max-w-[1240px]`), equilibrando o respiro editorial sem poluir o conteúdo.
- **Arcos orbitais e linhas-guia de 1px (`Vídeos`, `Onde Chegamos`, `FeedsClientes`):** arcos concêntricos sutis, eixo horizontal com metadados (`FEED // 01 DE 31` e `DIREÇÃO VISUAL & CONTEÚDO` sem seta, espaçados das bordas laterais) e **linhas verticais laterais contínuas** que nascem em `FeedsClientes` (acima do dissolve basal) e seguem sem interrupção até os cards de `PortfolioDesign`.
- **Cantoneiras técnicas (`⌝ / ⌞`):** aplicadas exclusivamente no card central ativo do Coverflow 3D de `Videos`.
- **Lockup de Soluções (`Serviços`):** `ELEVATO` em display semibold itálico `--brand-vivid` + sufixo em caixa alta; descrição direta abaixo do título (sem traço vertical intermediário).
- **Minimalismo em `Resultados`, `Sobre`, `Onde Chegamos` e `CTA`:** removidos selos/labels redundantes (sem bloco inferior de logo/ano em `Resultados`; sem logo nem fundo no endereço em `Sobre`; sem pílulas de países em `Onde Chegamos`, substituídas pelo subtítulo *"Do Espírito Santo para o Mundo"* em itálico light; no `CTA`, os fundadores integram a ilustração visual central com a seta ao fundo sem etiquetas ou crachás artificiais de texto).
- **Rotas secundárias (`/videos` e `/contato`):** topo padronizado com `NavbarSecundario` (botão Voltar à esquerda, `setinha.svg` — ou `setinha branca.png` em `/contato` — centralizada, Instagram + alternador de tema à direita). `/videos` exibe grid responsivo limpo de vídeos e `Footer` com `hideGrid` e `backToHome`; `/contato` utiliza superfície roxa contínua, scrollbar isolada (barra branca sobre trilho roxo via `html:has([data-contato-page])`), `ContatoForm` e `FooterContato`.

**Ritmo vertical:** `--section-y` (`clamp(4rem, 2.5rem + 4.5vw, 6.5rem)`) e `--section-y-immersive` aplicados como `py-[var(--section-y)]`. Divisores full-bleed (`border-b`) foram removidos: a troca de superfície separa as seções.

---

## 4. Diretrizes do Efeito *Liquid Glass* (com Toque Roxo Elevato)

O acabamento *liquid glass* traduz modernidade, tecnologia e sofisticação tátil — **sempre infundido com um toque sutil do roxo da marca** (`#6C2BFF` / `#8A3FFC` / `#D9C7FF`) na refração e nas bordas especulares.

### 4.1 Tokens *Liquid Glass*

#### Modo Claro (`Light Glass`)
```css
--glass-bg: linear-gradient(
  135deg,
  rgba(255, 255, 255, 0.76) 0%,
  rgba(247, 247, 245, 0.58) 58%,
  rgba(217, 199, 255, 0.26) 100%
);
--glass-bg-strong: linear-gradient(
  135deg,
  rgba(255, 255, 255, 0.88) 0%,
  rgba(247, 247, 245, 0.74) 60%,
  rgba(217, 199, 255, 0.34) 100%
);
--glass-border: rgba(108, 43, 255, 0.16);
--glass-border-hover: rgba(108, 43, 255, 0.36);
--glass-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.90),
                   inset 0 -1px 0 rgba(108, 43, 255, 0.08);
--glass-shadow: 0 12px 32px -12px rgba(23, 23, 28, 0.10),
                0 4px 16px -4px rgba(108, 43, 255, 0.10);
--glass-blur: blur(18px) saturate(165%);
```

#### Modo Escuro (`Dark Glass`)
```css
--glass-bg: linear-gradient(
  135deg,
  rgba(23, 23, 28, 0.70) 0%,
  rgba(17, 17, 21, 0.52) 58%,
  rgba(108, 43, 255, 0.16) 100%
);
--glass-bg-strong: linear-gradient(
  135deg,
  rgba(23, 23, 28, 0.86) 0%,
  rgba(17, 17, 21, 0.76) 60%,
  rgba(138, 63, 252, 0.20) 100%
);
--glass-border: rgba(217, 199, 255, 0.15);
--glass-border-hover: rgba(138, 63, 252, 0.48);
--glass-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.14),
                   inset 0 0 24px rgba(108, 43, 255, 0.08);
--glass-shadow: 0 18px 42px -14px rgba(0, 0, 0, 0.65),
                0 0 28px -10px rgba(108, 43, 255, 0.28);
--glass-blur: blur(20px) saturate(175%);
```

### 4.2 Regras de Uso & Performance do *Liquid Glass*
- **Brilho Especular Direcional:** Em componentes de destaque (navbar, botão primário secundário *glass*, controles do carrossel e cards KPI), incluir um filete luminoso superior (`1px` inset) e, no `:hover`, um leve deslocamento de brilho diagonal a `45°` remetendo à seta da marca.
- **Onde APLICAR:**
  1. Navbar flutuante fixa ao rolar (*sticky pill/bar*).
  2. Botão de alternância de tema (Light/Dark) e badges/eyebrows de destaque.
  3. Controles de navegação, indicadores de formato (`9:16` / `16:9`), botão Play e backdrop do **Modal de Vídeos**.
  4. Cards flutuantes de KPI/prova social sobre imagens ou glows sutis.
  5. Botões secundários sobre fotografia ou superfícies com gradiente.
- **Onde EVITAR:**
  - Não aplicar `backdrop-filter` em blocos longos de texto contínuo ou em dezenas de cards empilhados simultaneamente (compromete legibilidade e FPS em celulares).
  - Nunca empilhar mais de 2 camadas de *liquid glass* visíveis uma sobre a outra.
- **Degradação Graciosa:** Em `@media (prefers-reduced-transparency: reduce)` ou navegadores sem suporte a `backdrop-filter`, utilizar `--bg-surface-elevated` com 94% de opacidade mantendo borda roxa sutil.

---

## 5. Tipografia

Seguindo rigorosamente a hierarquia e a diretriz *"Tipografia menor, mais sofisticada, com respiro"* do Moodboard:

### 5.1 Família Tipográfica (única): Manrope

O projeto usa **uma única família: Manrope** (`next/font/google`, variável, `--font-manrope`). Display, corpo, labels e métricas se distinguem **apenas por peso, tamanho, itálico e tracking**. Não carregar outra família.

| Papel | Peso | Recurso |
| :--- | :--- | :--- |
| **Display / Títulos** | `300`–`400` (frase) + `600` (palavra-chave) | Tracking negativo; o eixo `opsz` troca automaticamente para o desenho "Display" (mais fechado) em corpos ≥ 32px |
| **Ênfase de marca** | `600` + *itálico* + `--brand-vivid` | Classe `.t-em` (destaques dentro de frases) e títulos `.t-h2` |
| **Corpo & UI** | `400` / `500` | Parágrafos, botões, navegação |
| **Labels & metadados** | `500`, caixa-alta | Classe `.t-meta` (tracking `+0.14em`, `tabular-nums`) |
| **Lockup de seção** | `ELEVATO` itálico `600` + RÓTULO `400` caixa-alta | Classes `.t-lockup` / `SectionLockup` |

> O único `UPPERCASE` permitido é o **rótulo do lockup** e os **metadados** (`.t-meta`). Títulos **nunca** em caixa-alta espaçada (regra antiga `+0.12em` revogada: os criativos reais usam frase em caixa normal com contraste de peso).

### 5.2 Escala Tipográfica (Manrope)

| Nível | Mobile (`360–430px`) → Notebook (`1280–1440px`) | Peso | Line-Height | Letter-Spacing | Notas |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display / H1 (Hero)** | `2.25rem` → `4.5rem` | `600` | `1.06` | `-0.035em` | Destaque em gradiente (sem itálico, por causa do `background-clip`) |
| **Display XL (Resultados)** | `2.85rem` → `7.5rem` | `400` + `700` | `0.98` | `-0.03em` | Mantido como aprovado |
| **H2 (`.t-h2` / `SectionTitle`)** | `2.25rem` → `4.25rem` | `600` itálico roxo (`--brand-vivid`) | `1.02` | `-0.035em` | Caixa normal; título completo em roxo; `text-wrap: balance` |
| **H3 / Card** | `1.1875rem` → `1.5rem` | `600` | `1.2` | `-0.02em` | |
| **Lead / Subtítulo** | `1rem` → `1.375rem` | `400` (ênfase `600`) | `1.4` | `-0.01em` | Cor `--text-secondary` |
| **Corpo** | `0.9375rem` → `1rem` | `400` | `1.65` | `0` | Máx. `58–65ch`; **nunca `text-justify`** |
| **Corpo pequeno** | `0.8125rem` → `0.875rem` | `400` / `500` | `1.55` | `0` | **Piso de 13px** (exceção: texto legal e chips sobre mídia) |
| **Lockup** | `0.875rem` | `ELEVATO` `600` itálico / rótulo `400` | `1.2` | `-0.03em` / `+0.04em` | |
| **Label / Metadado** | `0.6875rem` → `0.75rem` | `500` caixa-alta | `1.3` | `+0.14em` | `tabular-nums` |
| **KPI** | `3rem` → `5.25rem` | `700` | `1.0` | `-0.03em` | `tabular-nums lining-nums` |
| **Botão / CTA** | `0.875rem` → `0.9375rem` | `600` | `1.0` | `-0.01em` | |

**Renderização global (`app/globals.css`):** `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`, `font-kerning: normal`, `font-optical-sizing: auto`, `font-synthesis: none`, `font-feature-settings: "kern","liga","calt"`; `text-wrap: balance` em `h1–h3` e `pretty` em `p, li, blockquote`.

> **Regra de Legibilidade:** largura máxima de texto corrido `58ch`–`65ch`. Métricas usam `font-variant-numeric: tabular-nums lining-nums`.

### 5.3 Biblioteca Oficial de Ícones
- O projeto adota **`react-icons`** (`react-icons/fi`, `react-icons/fa6`, etc.) como a fonte única e padrão de ícones para microinterações, botões, redes sociais e navegação.
- Ícones de marca customizados da Elevato (como o símbolo da seta `↗` no gradiente oficial) residem como SVGs vetoriais puros em `public/img/marca/` (`icone setinha.svg`).

---

## 6. Espaçamentos, Bordas, Sombras & Elementos Gráficos

### 6.1 Sistema de Espaçamento (Base `4px` / `0.25rem`)
- **Container horizontal:** `max-width: 1240px` (centralizado).
  - Padding lateral Mobile (`< 640px`): `20px` (`px-5`).
  - Padding lateral Tablet (`640px–1023px`): `32px` (`px-8`).
  - Padding lateral Notebook (`≥ 1024px`): `40px` (`px-10`).
- **Ritmo vertical entre seções (`section padding-y`):**
  - Mobile: `64px` a `80px` (`py-16` a `py-20`).
  - Notebook: `96px` a `120px` (`py-24` a `py-[120px]`).
- **Gaps internos:**
  - Cabeçalho de seção → conteúdo: `32px` (Mobile) / `48px`–`56px` (Notebook).
  - Grid de cards: `16px`–`20px` (Mobile) / `24px`–`28px` (Notebook).
  - Padding interno de cards: `20px`–`24px` (Mobile) / `28px`–`32px` (Notebook).

### 6.2 Raios de Borda (*Border Radius*)
Combinação de rigor geométrico com suavidade moderna inspirada nas curvas da logo Elevato:
- `--radius-xs`: `6px` (tags retangulares, cantoneiras)
- `--radius-sm`: `10px` (inputs, botões pequenos)
- `--radius-md`: `14px` (botões padrão, thumbnails compactos)
- `--radius-lg`: `20px` (cards principais, slides de vídeo)
- `--radius-xl`: `24px` (modais, blocos de destaque, containers CTA)
- `--radius-pill`: `9999px` (eyebrows, pills de filtro, navbar flutuante, toggle de tema)

### 6.3 Elevação & Sombras
- **Light Mode:** Sombras extremamente limpas e difusas (`rgba(23, 23, 28, 0.06)` a `0.10`), somadas a um toque sutil de roxo (`rgba(108, 43, 255, 0.12)`) apenas em estados `:hover` ou cards selecionados.
- **Dark Mode:** Profundidade via contraste de superfície (`#08080A` → `#111115` → `#17171C`) + bordas iluminadas (`1px`) + halos roxos controlados (`0 0 36px -12px rgba(108, 43, 255, 0.35)`).

### 6.4 Vocabulário Gráfico Oficial (9 Elementos do Moodboard)
1. **Seta Principal (`↗`):** Presente em CTAs primários (com micro-translação `translate(2px, -2px)` no hover), assinatura de marca e indicadores de link externo/case.
2. **Linha Diagonal (`45°`):** Fios finos (`1px`–`1.5px`) em `#6C2BFF` ou gradiente da marca atuando como divisores dinâmicos ou acentos em cards de case/serviço.
3. **Fragmentos de Seta (`⌝`):** Cantoneiras sutis em 2 cantos opostos de containers estratégicos (ex.: vídeo ativo, case em destaque, selos).
4. **Interseções (`×`):** Marcadores geométricos finos em pontos de encontro de grids editoriais (opacidade `12%`–`25%`).
5. **Quadros e Destaque (`□`):** Molduras finas `1px` para enquadrar dados, labels de seção ou métricas secundárias.
6. **Grid Modular (`⋮⋮⋮`):** Padrão de pontos discretos (`dot-grid`, `24px × 24px`, opacidade `8%`–`14%`) como plano de fundo técnico em seções como `OndeChegamos` e `Resultados`.
7. **Arcos e Movimento (`╭`):** Arcos circulares/orbitais ultrafinos com brilho roxo nas bordas (inspirados no topo do Moodboard e `Logo 1 cor e fundo.png`), usados no `Hero`, `OndeChegamos` e `CTA`.
8. **Glow e Textura:** Esferas difusas roxo/magenta em baixa opacidade combinadas a *grain* leve em áreas escuras.
9. **Degradês Estratégicos:** Aplicados pontualmente em blocos de alto impacto (`Resultados`, `Posicionamento`, `CTA`) e sobreposições de mídia.

---

## 7. Sistema de Tema Automático (Baseado no Horário)

### 7.1 Regra Horária Predefinida
A landing page define automaticamente o tema conforme o **horário local do dispositivo do visitante**:

| Faixa Horária (Local) | Tema Predefinido | Atributo/Classe Raiz | Atmosfera |
| :--- | :--- | :--- | :--- |
| **`06:00` às `17:59`** | **Modo Claro (`light`)** | `data-theme="light"` | Editorial luminoso em `#F7F7F5` com acentos `#6C2BFF` e *Light Glass* |
| **`18:00` às `05:59`** | **Modo Escuro (`dark`)** | `data-theme="dark"` (`.dark`) | Sofisticação noturna em `#08080A` com halos `#8A3FFC`/`#C526FF` e *Dark Glass* |

### 7.2 Comportamento Técnico & UX
1. **Zero Flash (Anti-FOUC):** Um script inline leve executado antes da renderização no `<head>` lê o horário local (`new Date().getHours()`) — ou a preferência manual válida — e aplica o tema imediatamente no `<html>` antes do primeiro *paint*.
2. **Controle Manual (Override):** A navbar oferece um botão compacto em *liquid glass* (ícone Sol / Lua com tooltip claro) permitindo que o usuário alterne livremente entre Claro e Escuro a qualquer momento.
3. **Política de Persistência Inteligente:**
   - Se o usuário **não** clicar no toggle, o tema sempre segue a regra automática (`06:00–17:59` Claro / `18:00–05:59` Escuro).
   - Se o usuário alternar manualmente, salvar a escolha junto ao período atual (`day` ou `night`) no `localStorage`. Ao virar para o próximo período (às `06:00` ou às `18:00`), o override expira suavemente e o modo automático volta a atuar (mantendo a proposta viva sem ignorar a escolha da sessão atual).
4. **Transição Unificada (View Transitions API):** Mudanças manuais de tema utilizam `document.startViewTransition` com callback síncrona (`flushSync`), garantindo crossfade unificado via GPU entre `<canvas>`, gradientes e seções — nunca aplicar `transition: background-color` individual em `body`/`header`/`section`.
5. **Coerência Visual em Mídia:** Fotografias e thumbnails de vídeo mantêm suas cores naturais em ambos os temas; apenas overlays de legibilidade, molduras e badges *liquid glass* adaptam sua opacidade/contraste.

---

## 8. Responsividade (100% Responsivo — Prioridade Notebooks & Celulares)

O projeto adota estratégia **Mobile-First**, garantindo **100% de responsividade em todas as larguras de tela**, com validação e refinamento prioritário para os dois perfis dominantes de acesso: **Celulares (Mobile)** e **Notebooks (Laptops)**.

### 8.1 Matriz de Breakpoints (Alinhada ao Tailwind CSS v4)

| Faixa | Breakpoint | Dispositivo Alvo | Prioridade | Grid / Colunas | Container & Margens |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Base** | `320px – 639px` | **Celulares (foco `360px`–`430px`)** | **Prioridade Máxima** | 1 col (ou 2 cols compactas em KPIs) | `100%`, padding `20px` |
| **`sm`** | `≥ 640px` | Mobile Landscape / Phablets | Suporte total | 2 cols | `100%`, padding `24px` |
| **`md`** | `≥ 768px` | Tablets (iPad retrato) | Suporte total | 2 cols | `100%`, padding `32px` |
| **`lg`** | `≥ 1024px` | Tablets paisagem / Notebooks compactos | Alta | 12 cols | `max-w-[1024px]`, padding `32px` |
| **`xl`** | `≥ 1280px` | **Notebooks padrão (`1280×720`, `1366×768`, `1440×900`)** | **Prioridade Máxima** | 12 cols | `max-w-[1240px]`, padding `40px` |
| **`2xl`** | `≥ 1536px` | Monitores Desktop / Ultrawide | Suporte total | 12 cols (centralizado) | `max-w-[1280px]` (evita esticamento) |

### 8.2 Regras Específicas — Prioridade 1: Celulares (Mobile `360px–430px`)
- **Zero Overflow Horizontal:** Aplicar `overflow-x: clip` no container raiz; elementos decorativos (glows, arcos, diagonais) confinados dentro de wrappers com `overflow-hidden`.
- **Ergonomia de Toque (*Touch Targets*):** Todos os botões, links de menu, setas do carrossel, cards clicáveis e botão fechar do modal devem ter área clicável mínima de `44×44px`.
- **Header & Navegação Mobile:** Barra fixa fina (`60px` de altura) em *liquid glass* contendo Logo (esquerda) + Toggle de Tema + Botão Menu (direita). Drawer/overlay fullscreen limpo em *liquid glass* forte com links grandes, divisor diagonal e CTA de conversão no alcance do polegar.
- **Ritmo de Leitura & Densidade:** Seções empilhadas verticalmente com títulos claros, badges concisos e cards sem excesso de texto visível simultaneamente.
- **Interação Tátil em Carrosséis & Galerias:** Suporte nativo a gesto de arraste (*swipe*), inércia suave e indicadores visuais de posição (*dots/barra de progresso*).
- **Modal de Vídeo Mobile:** Ocupa até `100dvh` (`dvh` para respeitar barra dinâmica do Safari/Chrome móvel). Vídeos `9:16` preenchem de forma imersiva em retrato; vídeos `16:9` centralizam com área segura para controles e botão fechar de fácil alcance.

### 8.3 Regras Específicas — Prioridade 2: Notebooks (`1280×720`, `1366×768`, `1440×900`)
- **Disciplina *Above the Fold* (Altura Útil `620px–780px`):** O `Hero` NÃO pode exceder `100svh` nem empurrar os CTAs para fora da primeira dobra em notebooks de `768px` de altura. Usar `min-h-[calc(100svh-80px)]` com alinhamento equilibrado e espaçamento vertical proporcional à altura (`clamp()`).
- **Conforto de Leitura & Respiro:** Manter `max-w-[1240px]` para que as 12 colunas conservem proporção editorial elegante sem linhas intermináveis nem excesso de compressão.
- **Navbar Desktop/Notebook:** Barra flutuante centralizada em *liquid glass* (`height: 64px`–`68px`) contendo: Logo Horizontal (esquerda) · Links de navegação diretos (centro) · Toggle de Tema + CTA primário com seta `↗` (direita).
- **Interatividade de Ponteiro:** Estados `:hover` refinados (elevação sutil `-2px` a `-4px`, realce de borda roxa, animação da seta `↗`, pausa automática do coverflow ao passar o mouse).
- **Modal de Vídeo em Notebook:** Limitado a `max-h-[86vh]` e `max-w-[90vw]`, ajustando automaticamente a caixa do player para `9:16` (retrato centralizado com proporção vertical confortável) ou `16:9` (widescreen cinematográfico) sem barra de rolagem interna.

---

## 9. Arquitetura de Seções da Landing Page (Ordem Obrigatória)

A página segue rigorosamente a sequência abaixo, construindo uma jornada de **impacto → prova audiovisual → oferta → dados → autoridade humana → alcance → portfólio → validação social → manifesto → conversão**.

> **Navegação Fixa (Header):** Flutuante em *liquid glass*, transparente/integrada no topo e com blur + borda roxa sutil ao rolar. Links rápidos para as âncoras principais (`Vídeos`, `Serviços`, `Resultados`, `Sobre`, `Portfólio`, `Contato`), toggle de tema e CTA primário.

---

### Seção 1 — `Hero`
- **Objetivo:** Capturar atenção imediata, comunicar o posicionamento da **Elevato Estratégia** e conduzir à ação principal ou exploração do portfólio.
- **Atmosfera & Elementos Visuais:**
  - Fundo com arco orbital fino luminoso (`╭`), glow roxo/magenta sutil posicionado assimetricamente e linha diagonal `45°` de acento.
  - Eyebrow em *liquid glass* (`ESTRATÉGIA · PESSOAS · IDEIAS · RESULTADOS`) com ponto luminoso em `#6C2BFF`.
  - Headline principal em `Manrope` (ex.: *"Estratégia que move marcas adiante."*) com destaque cromático pontual em `#6C2BFF`/`#8A3FFC` ou gradiente da marca em apenas 1–2 palavras-chave.
  - Subtítulo conciso em `Manrope` explicando a atuação integrada (estratégia, conteúdo, audiovisual, design e performance).
  - Par de CTAs: **CTA Primário** sólido `#6C2BFF` com seta `↗` animada + **CTA Secundário** em *liquid glass* com borda roxa sutil.
  - Composição visual editorial de apoio (retrato/cena real estratégica ou composição com fragmentos de seta `⌝` + micro-card flutuante em *liquid glass* com KPI-síntese).
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Grid assimétrico 12 colunas (7 cols texto/CTA + 5 cols composição visual editorial), garantindo visibilidade integral *above the fold* em `1366×768`.
  - *Mobile:* Empilhamento limpo (Eyebrow → Headline → Subtítulo → CTAs em largura confortável → Composição visual compacta), sem sobreposição excessiva.

---

### Seção 2 — `Videos` *(Carrossel Coverflow + Modal)*
- **Objetivo:** Exibir imediatamente a força audiovisual, criativa e estratégica da agência (Reels, campanhas, bastidores, filmes institucionais e cases em movimento).
- **Especificação do Carrossel Coverflow:**
  - **Estética Coverflow 3D/Profundidade:** Slide central em destaque (`scale: 1`, `opacity: 1`, borda roxa iluminada, sombra com halo suave); slides adjacentes recuados com escala reduzida (`~0.82`–`0.88`), leve rotação em perspectiva (`rotateY`) e opacidade suave (`~0.55`–`0.72`).
  - **Autoplay Inteligente:** Avanço automático suave (intervalo recomendado `4.5s`–`5.5s`) com indicador de progresso discreto. **Pausa automaticamente** ao: (1) hover do mouse, (2) foco de teclado, (3) arraste/interação tátil, (4) abertura do modal ou (5) aba em segundo plano (`visibilitychange`) / `prefers-reduced-motion`.
  - **Suporte Híbrido a Formatos `9:16` e `16:9`:**
    - Cada item declara explicitamente seu `aspectRatio: '9:16' | '16:9'`.
    - **Consistência de Altura no Palco (Zero Layout Shift):** Todos os slides compartilham uma **altura máxima de palco harmonizada** — itens `9:16` assumem largura vertical proporcional (ex.: `~270×480px` no notebook) enquanto itens `16:9` assumem largura horizontal proporcional dentro de uma moldura elegante centralizada (ex.: `~560×315px` ou `~640×360px` centralizada verticalmente na mesma altura de pista), evitando saltos bruscos de altura na página ao alternar entre um vídeo vertical e um horizontal.
    - Badge discreta em *liquid glass* no canto superior indicando categoria/formato (ex.: `Reels · 9:16` ou `Filme · 16:9`) + botão Play circular em *liquid glass* com destaque roxo no centro do card ativo.
    - Suporte opcional a preview silencioso em loop no slide central ativo (ou thumbnail de alta resolução com carregamento *lazy* para performance).
  - **Abertura em Modal Cinematográfico:**
    - Clicar no vídeo central (ou no botão Play) abre um **Modal sobreposto** com backdrop escuro translúcido em *liquid glass* (`rgba(8, 8, 10, 0.84)` + `blur(20px)`).
    - O player no modal adapta seu container fielmente ao formato do vídeo (`aspect-[9/16]` para verticais com altura limitada a `85vh`/`88dvh`; `aspect-[16/9]` para horizontais com largura até `min(1040px, 92vw)`).
    - Controles completos: play/pause, áudio ativo ao abrir (iniciado por gesto do usuário), barra de progresso, título/cliente do projeto, botões Anterior/Próximo em *liquid glass* para navegar pelos vídeos sem sair do modal, e botão Fechar (`×`) + tecla `ESC` + clique fora para encerrar.
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Visão simultânea do card ativo + 1 a 2 cards laterais de cada lado + setas laterais flutuantes em *liquid glass*.
  - *Mobile:* Card central dominante (`~78%–84%` da largura) com *peek* visível dos vizinhos laterais indicando continuidade, swipe fluido com snap central e controles compactos abaixo.

---

### Seção 3 — `Servicos`
- **Objetivo:** Apresentar com clareza as 5 frentes de atuação integrada da Elevato (Elevato Base, Elevato Movimento, Elevato Pulso, Elevato Rota e Elevato Tecnologia) em um formato clean, escaneável e altamente comercial inspirado em planos verticais.
- **Direção Visual:**
  - Cabeçalho centralizado com H2 monumental e expandido (`SERVIÇOS`) sobreposto a subtítulo conciso e refinado (`Conheça nossas soluções`), com a largura do título predominando horizontalmente.
  - Cards verticais no estilo planos de assinatura: placeholder de imagem horizontal (`16:10`) com ícone limpo centralizado, título em roxo da marca, indicador sutil `★ Carro-chefe` no `Elevato Pulso`, descrição de 2–3 linhas justificada (`text-justify`), lista vertical de serviços com ícones vetoriais monocromáticos (sem fundo circular) e botão de ação personalizado (`Quero o Elevato... ↗`) fixado na base do card.
  - Ordem alfabética dos títulos: **Elevato Base** → **Elevato Movimento** → **Elevato Pulso** → **Elevato Rota** → **Elevato Tecnologia**.
  - Destaque sutil e eficiente no **Elevato Pulso**: gradiente suave de fundo, borda e sombra difusa em roxo Elevato, e leve projeção vertical em telas grandes, sem sobrecarregar a composição.
- **Adaptação Notebook vs. Mobile:**
  - *Telas maiores e desktops (`lg ≥ 1024px`):* Carrossel exibindo 3 cards por vez com setas de navegação laterais e indicadores visuais.
  - *Tablets (`sm` a `md`):* Exibição de 2 cards por vez com navegação suave por setas e toque.
  - *Mobile (`< 640px`):* Carrossel de 1 card por vez (`snap-center`), swipe nativo touch e indicadores interativos de bolinhas abaixo (sem botões de prev/next), inicializado diretamente no card do **Elevato Pulso**.

---

### Seção 4 — `Resultados`
- **Objetivo:** Provar capacidade de entrega com números reais e impacto mensurável (ex.: `+60 marcas atendidas`, `+420% crescimento médio`, `+200% crescimento`, `6x mais leads` — referência direta ao Moodboard).
- **Direção Visual:**
  - Seção de **alto impacto visual** inspirada nos cards roxo/escuro do Moodboard (`+60` / `+420%` e `Case: Da visão ao resultado`).
  - Pode adotar faixa de contraste estratégico (superfície com degradê roxo controlado ou cards com *dot grid* modular + glow sutil + painéis *liquid glass* para métricas secundárias).
  - Números grandes em `Manrope` (`tabular-nums`) acompanhados de rótulos curtos em `Manrope` e uma linha fina horizontal/diagonal separadora.
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Linha de 4 métricas principais (ou layout 2×2 com bloco narrativo editorial ao lado).
  - *Mobile:* Grid `2×2` bem espaçado com números escalados com precisão (`32px`–`36px`) para evitar quebras desarmônicas.

---

### Seção 5 — `Sobre`
- **Objetivo:** Humanizar a marca, apresentar a infraestrutura de ponta, equipe presencial e o manifesto prático da Elevato (*"Pessoas movem estratégia."* / *"Posicionamento vem antes da venda"*).
- **Direção Visual:**
  - **Narrativa visual imersiva da sede em Vitória – ES:** sem expansão dinâmica artificial (`ScrollExpand` descontinuado). A seção ocupa 100vw com respiro inicial de cabeçalho onde o topo da fotografia da equipe já surge convidando à rolagem.
  - **Desktop & Laptops (`lg+`):** scroll horizontal contínuo em 4 atos cinematográficos (`w-[400vw]`, `lg:h-[410svh]`):
    1. *Ato 1 (100vw × 100vh):* Foto panorâmica da equipe completa reunida na agência (`Agência criativa cheia de vida.webp`).
    2. *Ato 2 (100vw × 100vh):* Mosaico arquitetônico com a porta/símbolo da Sala de Estratégia, mesa de trabalho colaborativo, `ambiente-3.webp` destacando o manifesto *"Posicionamento vem antes da venda"* com iluminação quente, e salas executivas de reunião.
    3. *Ato 3 (100vw × 100vh):* Lounge criativo panorâmico com poltronas de couro marrom, letreiro neon e parede *"Pense Fora da Caixa"* (`sede-3.webp`) em tela cheia sem cortes laterais.
    4. *Ato 4 (100vw × 100vh):* Detalhes audiovisuais e artísticos com coluna horizontal ampla (`67vw`) para claquete e quadros de arte (`sede-claquete-estante.webp` e `sede-obras-abstratas.webp`) e coluna vertical (`33vw`, divisão `40%/60%`) para porta de vidro (`sede-entrada-vidro.webp`) e câmera Yashica com livros e peças de xadrez (`sede-detalhes-camera.webp`, foco `center 42%`).
  - **Mobile (< `lg`):** foto panorâmica Hero inicial, 2 pares proporcionais de salas executivas (`SOBRE_MOBILE_ROWS_TOP`), destaque do Lounge `sede-3.webp` em largura total (`100vw`, `aspect-[16/10]`), trio vertical (`SOBRE_MOBILE_ROW_TRIO`) e dupla horizontal (`SOBRE_MOBILE_ROW_DUO`) respeitando a proporção real de cada imagem.

---

### Seção 6 — `OndeChegamos`
- **Objetivo:** Demonstrar alcance geográfico, expansão e amplitude de impacto da agência (*"Do Espírito Santo para o Mundo"*).
- **Direção Visual:**
  - Estética tecnológica e orbital estática (anéis concêntricos de `1px`, `dot-grid` e glow ambiente, sem listeners de scroll).
  - **Globo Geográfico Interativo (`GlobePulse`):** projeção ortográfica em `d3-geo` redesenhada apenas sob demanda (arraste, zoom, tema ou resize — sem loop `rAF` contínuo). A vista inicial já exibe todos os 5 destinos marcados separadamente (**Espírito Santo**, **Rio de Janeiro**, **Minas Gerais**, **Estados Unidos** e **Portugal**) com pontos pulsantes e rótulos clicáveis.
  - Controles de zoom (`+`, `−` e recentralizar) centralizados em linha logo abaixo do globo (sem texto explicativo); no desktop aceita `Ctrl/⌘ + roda` ou pinça no trackpad, mantendo o scroll da página livre.
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Título e subtítulo acima do globo centralizado e controles abaixo.
  - *Mobile:* Globo no topo com `touch-action: pan-y` (rolagem vertical livre), controles abaixo e cabeçalho logo em seguida.

---

### Seção 7 — `Portfolio`
- **Objetivo:** Apresentar a direção criativa da Elevato através de feeds reais de clientes, design gráfico, identidade visual e campanhas audiovisuais.
- **Direção Visual:**
  - **Feeds de Clientes (`FeedsClientes.tsx`):** carrossel interativo em mockup de smartphone (`aspect-[9/16.2]` sem Home Bar duplicado — usando o indicador nativo dos próprios prints — e `Dynamic Island` compacta no topo), janela de montagem `±2` para máxima fluidez, metadados laterais limpos (`FEED // 01 DE 31`) e linhas laterais verticais contínuas que conectam visualmente a seção superior à grade de design.
  - **Design & Identidade Visual (`PortfolioDesign.tsx`):**
    - Seletor de abas minimalista com 3 frentes: *"Artes"*, *"Identidade visual"* e *"Campanhas"*.
    - **Aba Artes (por nicho):** colagem editorial fluida sem caixas de card ou molduras artificiais, sem tags/badges flutuantes sobrepostas e com cantos suavemente arredondados (`rounded-2xl`). Paginação responsiva (4 artes no mobile `< 640px` e 6 artes no desktop `≥ 640px`) com botão *"Ver mais"* expansível com visual adaptado ao tema.
    - **Aba Identidade visual:** apresentação curada dos cases principais (**Bubu** e **Matte Club**), seguindo a hierarquia visual: 1) Logo principal em destaque, 2) Paleta de cores à esquerda, e 3) Dois mockups de aplicação da marca.
    - **Aba Campanhas:** produções audiovisuais institucionais (`INSTITUCIONAL_VIDEO_WORKS`) com abertura em modal.

---

### Seção 8 — `Depoimentos`
- **Objetivo:** Validar autoridade e relacionamento por meio de relatos autênticos de clientes (*"Parceria para ir mais longe."*).
- **Direção Visual:**
  - Cards refinados com aspas geométricas sutis em `#6C2BFF`, texto do depoimento em `Manrope` com ótimo `line-height`, foto real/avatar do cliente, nome, cargo e empresa.
  - Superfície elevada limpa (com variante *liquid glass* sutil para o depoimento em destaque), evitando poluição visual com estrelas exageradas.
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Grid 3 colunas equilibrado ou carrossel suave horizontal de 2–3 cards visíveis.
  - *Mobile:* Carrossel tátil com swipe suave (1 card por vez + *peek* lateral) ou pilha limpa de destaques com paginação clara.

---

### Seção 9 — `Posicionamento`
- **Objetivo:** Consolidar o manifesto estratégico da Elevato — o porquê da agência existir e o que separa marcas comuns de **marcas em movimento**.
- **Direção Visual:**
  - Bloco editorial de grande impacto estético e contraste (inspirado nas peças escuras com a seta/X roxo monumental e frases curtas do Moodboard: *"Transformar marcas. Impulsionar pessoas."* / *"Mais estratégia. Mais conquistas."*).
  - Composição tipográfica forte com afirmações curtas contrastadas (ex.: 3 a 4 princípios de posicionamento em linhas numeradas ou colunas limpas) sobre fundo escuro com textura *grain* e forma geométrica da seta em baixa opacidade ao fundo.
  - No Light Mode, esta seção funciona intencionalmente como um **bloco de respiro/contraste escuro** (cumprindo a diretriz do Moodboard: *"Alternar entre fundos claros e escuros"*), ou com cartão monolítico escuro centralizado.
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Composição editorial ampla (headline manifesto à esquerda + pilares numerados com divisores finos à direita).
  - *Mobile:* Manifesto empilhado com excelente contraste, divisores limpos e espaçamento confortável.

---

### Seção 10 — `CTA` (com Fundadores Unificados)
- **Objetivo:** Converter o visitante qualificado e apresentar a liderança fundadora da agência em uma única composição de alto impacto e autoridade humana.
- **Direção Visual:**
  - **Ilustração visual autoral centralizada:**
    - Recorte em PNG sem fundo dos fundadores **Palloma Spala e Ivan Boone** (`public/img/fundadores/fundadores-cutout.png`), capturando do peito para cima com postura confiante e vestuário institucional da Elevato.
    - Seta oficial da marca (`public/img/marca/setinha.svg`) em escala monumental posicionada ao fundo com opacidade controlada (`opacity-25 dark:opacity-20`), transmitindo elevação e energia sem competir com os retratos.
    - Telas anguladas e flutuantes de smartphone com os perfis oficiais do Instagram ladeando os fundadores, compondo um conjunto unificado de autoridade digital e prova de presença.
    - Sem etiquetas, crachás artificiais ou textos sobrepostos aos rostos dos fundadores.
  - Headline direta com ênfase visual *"sabe como fazer isso."* em estilo marca-texto (`bg-brand text-white`).
  - Par de botões de ação: botão primário de alta conversão direcionando para `/contato` (*"Quero contar minha história com vocês"*) + botão secundário em estilo outline roxo direcionando ao Instagram oficial.
- **Adaptação Notebook vs. Mobile:**
  - *Notebook:* Composição horizontal equilibrada dentro do card `max-w-[1240px]`, com os fundadores e as telas do Instagram centralizados com profundidade e respiro generoso.
  - *Mobile:* Empilhamento conciso com a composição visual dos fundadores em destaque, mantendo botões de ação confortáveis para toque.

---

### Seção 11 — `Footer`
- **Objetivo:** Encerramento institucional sólido, canais diretos, redes sociais, endereço e identidade legal.
- **Direção Visual:**
  - Sem borda superior (`border-t`) e sem linha vertical central; degradê condicional (branco → roxo no Light / preto → roxo no Dark), composição centralizada dentro de `max-w-[1240px]`.
  - Bloco superior centralizado: Logo oficial Elevato (`Logo 2 light.svg` / `Logo 2 dark.svg`) + tagline *"Estratégia que move marcas adiante."*.
  - Fileiras organizadas de botões em pílula para **Redes sociais** (4 colunas em `sm+`, 2 no mobile) e **Contato / Endereço** (WhatsApp, E-mail, Google Maps).
  - Botão de retorno (`BackToTopButton` na landing page ou retorno à home em rotas secundárias), direitos autorais (`© Elevato Estratégia`) e assinatura discreta (`DevelopedBy`).
  - Na rota `/contato`, `FooterContato` mantém os mesmos canais essenciais diretamente sobre o fundo roxo contínuo da página.

---

## 10. Motion, Microinterações & Acessibilidade

### 10.1 Diretrizes de Movimento
- **Curva padrão Elevato:** `cubic-bezier(0.22, 1, 0.36, 1)` (arranque preciso, desaceleração elegante — transmite direção e controle).
- **Direcionalidade:** Entradas sutis com micro-deslocamento vertical (`12px`–`20px`) ou diagonal suave (`↗` em botões/setas), duração entre `220ms` (microinterações) e `600ms` (revelação de seções).
- **Seta viva (`↗`):** Em botões e cards clicáveis, o ícone da seta executa um leve deslocamento de `translate(3px, -3px)` no hover.
- **Acessibilidade de Movimento:** Respeitar integralmente `@media (prefers-reduced-motion: reduce)` — desativando autoplay do carrossel, rotações 3D e transições longas.

### 10.2 Checklist de Qualidade & Acessibilidade
- [ ] Contraste mínimo **WCAG 2.1 AA** (`≥ 4.5:1` texto normal, `≥ 3:1` texto grande/UI) validado tanto em **Light Mode** quanto em **Dark Mode**.
- [ ] Tema automático funcional sem flash visual (`06:00–17:59` Light / `18:00–05:59` Dark) + toggle manual acessível via teclado.
- [ ] Semântica HTML5 correta (`header`, `main`, `section`, `footer`, hierarquia única de `h1` → `h2` → `h3`).
- [ ] Modal de vídeos com *focus trap*, `aria-modal="true"`, fechamento via `ESC` e retorno de foco ao elemento acionador.
- [ ] Validação visual obrigatória nas viewports prioritárias: **Mobile (`360px`, `390px`, `430px`)** e **Notebooks (`1280×720`, `1366×768`, `1440×900`)**, além de Tablet (`768px`) e Desktop amplo (`1920px`).

---

## 11. Diretrizes Anti-Vícios de IA (Estética Humana, Autoral e Profissional)

Para assegurar que o design da landing page transpareça sofisticação humana, autoral e com padrão de estúdio de ponta, é expressamente proibido o uso de clichês e vícios recorrentes de interfaces geradas por IA:

1. **PROIBIDO: Fundo em tudo e abuso de *liquid glass* sem função:**
   - **O conteúdo e a tipografia devem respirar diretamente sobre o canvas da página.** Não encapsular todo texto, título ou elemento em caixas com fundo (`bg-surface`, `bg-surface-alt`, pills com fundo ou placas cinzas/brancas desnecessárias).
   - O acabamento *liquid glass* deve ser reservado exclusivamente para elementos flutuantes reais com sobreposição (como a navbar fixa que rola por cima do conteúdo e modais de tela cheia).
   - Textos de apoio, cabeçalhos, categorias, tags e listas devem viver naturalmente na página sem "tarjas" ou fundos artificiais.
2. **PROIBIDO: Pontinho luminoso ("status dot" / bolinha decorativa) ao lado de subtítulos, badges ou eyebrows:**
   - Não utilizar `h-1.5 w-1.5 rounded-full bg-brand` ou semelhantes grudados em textos de cabeçalho (`• SOBRE NÓS`, `• PORTFÓLIO`, `• FEEDS`).
   - Se for um badge ou eyebrow, utilizar tipografia limpa, tracking expandido e caixa alta autossuficiente, sem ornamentos arbitrários.
3. **PROIBIDO: Poluição com micro-ícones desnecessários:**
   - Evitar colocar ícones pequenos forçados em cada botão de rádio, aba ou item de menu quando o texto por si só já comunica com clareza e elegância.
4. **PROIBIDO: Texto descritivo explicativo óbvio sob seletores:**
   - Não adicionar parágrafos redundantes abaixo de botões/filtros (ex.: "Clique aqui para alternar entre artes e projetos"). A interação deve ser autoevidente pelo design.
5. **PROIBIDO: Overdoses de gradiente arco-íris, glows excessivos ou bordas iluminadas artificiais:**
   - O uso da cor deve ser estrutural e pontual (foco, conversão e acento). Evitar fazer todo card parecer um painel sci-fi ou "Web3 template".
6. **PROIBIDO: Emojis ou símbolos clichês de IA (✨, 🚀, 💡, ⚡) em títulos e CTAs:**
   - A Elevato é uma agência de comunicação estratégica e posicionamento corporativo sério. Toda comunicação visual deve ser editorial, tipográfica e fundamentada.
7. **Priorizar design editorial minimalista:**
   - Respiro generoso (*whitespace*), alinhamento rigoroso, hierarquia tipográfica precisa com Manrope (família única), e protagonismo absoluto das peças e projetos reais da agência.
