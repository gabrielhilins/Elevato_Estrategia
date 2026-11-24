export const PRELOADER_TIMINGS = {
  /** Quantidade mínima de pulsações quando os assets já estão prontos (0 = sem pulsar no melhor cenário) */
  requiredPulses: 0,
  /** Janela inicial com a setinha estática em 100% aguardando assets rápidos antes de iniciar pulsação (ms) */
  initialGraceMs: 140,
  /** Duração de cada pulsação completa de opacidade em ms quando a rede precisa aguardar (1.05s = ritmo ágil e suave) */
  pulseCycleMs: 1050,
  /** Pausa nítida com a setinha estática em 100% antes do voo para a Logo 2 (ms) */
  holdAtFullOpacityMs: 60,
  /** Duração do voo/encaixe da setinha até sua posição exata na Logo 2 (ms) */
  dockingDurationMs: 520,
  /** Atraso após o início do voo para revelar as letras da Logo 2 ao redor da seta (ms) */
  lettersRevealDelayMs: 110,
  /** Tempo de repouso estático da Logo 2 completa antes de iniciar a abertura da página (ms) */
  logoHoldMs: 340,
  /** Momento (após início da abertura) em que Navbar e Vídeos são liberados junto com a subida da cortina (ms) */
  siteRevealTriggerDelayMs: 150,
  /** Duração total da transição cinematográfica de baixo para cima (ms) */
  curtainDurationMs: 850,
  /** Teto máximo de espera em redes muito lentas antes de liberar a entrada (ms) */
  maxAssetWaitMs: 14000,
} as const;

export const PRELOADER_ICON_ASSET = {
  src: "/img/marca/setinha.svg",
  alt: "Elevato Estratégia",
  width: 351,
  height: 323,
} as const;

export const PRELOADER_BRAND_ASSETS = {
  light: {
    src: "/img/marca/Logo 2 light.svg",
    alt: "Elevato Estratégia",
    width: 1207,
    height: 344,
  },
  dark: {
    src: "/img/marca/Logo 2 dark.svg",
    alt: "Elevato Estratégia",
    width: 1207,
    height: 344,
  },
} as const;

/**
 * Métricas percentuais exatas do glifo da setinha dentro de `Logo 2 light/dark.svg` (viewBox 1207×344),
 * compensando as margens internas de `setinha.svg` (351×323) para encaixe sub-pixel.
 */
export const PRELOADER_ARROW_SLOT = {
  left: "52.9522%",
  top: "11.8286%",
  width: "19.5108%",
  height: "63.3421%",
  /** Deslocamento exato da vaga até o centro geométrico da tela durante o carregamento */
  centeredTransform: "translate3d(-61.85%, 9.33%, 0) scale(1.65)",
  dockedTransform: "translate3d(0, 0, 0) scale(1)",
  /** Recorte `evenodd` que isola o restante da Logo 2 deixando o vão da setinha livre */
  wordmarkClipPath:
    "polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 53.1% 18.2%, 53.1% 69.3%, 71.1% 69.3%, 71.1% 18.2%, 53.1% 18.2%)",
} as const;
