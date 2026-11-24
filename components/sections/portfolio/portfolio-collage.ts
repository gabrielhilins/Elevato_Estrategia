import type {
  BrandIdentityProject,
  PortfolioNicheCluster,
} from "@/data/portfolio";

export const SWIPE_THRESHOLD_PX = 35;

/** Slides visualmente idênticos ou repetidos entre carrosséis do mesmo nicho — mantidos no lightbox, mas ignorados na capa 3×3 do card. */
export const EXCLUDED_DUPLICATE_GRID_TILES = new Set<string>([
  "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 C.webp",
  "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 D.webp",
  "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_06.webp",
  "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b6.webp",
  "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c4.webp",
  "/img/portfolio/arte/Segurança/Carrossel 4/24-11- F.webp",
  "/img/portfolio/arte/Segurança/Carrossel 4/24-11 -D.webp",
  "/img/portfolio/arte/Tecnologia/Carrossel 4/23-11 - B-100.webp",
  "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7(1).webp",
  "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a07.webp",
  "/img/portfolio/arte/Imobiliária/Carrossel/Slide 9.webp",
  "/img/portfolio/arte/E-commerce/Artes para anúncios/Anúncio 1/Campanha 08_08 - Anúncio STORY.webp",
  "/img/portfolio/arte/E-commerce/Banners Site/DESKTOP.webp",
  "/img/portfolio/arte/E-commerce/Banners Site/MOBILE.webp",
  "/img/portfolio/arte/E-commerce/Banners Site/BANNER.webp",
]);

export interface CollageTile {
  src: string;
  pieceIndex: number;
  slideIndex: number;
  pieceType: string;
}

export interface ActiveModalState {
  niche: PortfolioNicheCluster;
  pieceIndex: number;
  slideIndex: number;
}

export interface ActiveBrandModalState {
  project: BrandIdentityProject;
  slideIndex: number;
}

export function getCollageTiles(niche: PortfolioNicheCluster): CollageTile[] {
  const tiles: CollageTile[] = [];
  const seenSrc = new Set<string>();
  const seenNorm = new Set<string>();

  const normalizeSrc = (src: string) => {
    const filename = src.split("/").pop() ?? src;
    return filename.replace(/\s*\(\d+\)/g, "").toLowerCase();
  };

  const maxSlides = Math.max(
    ...niche.pieces.map((piece) => piece.images?.length ?? (piece.image ? 1 : 0)),
    0,
  );

  // 1ª Passagem: Prioriza capas de peças/carrosséis distintos do nicho
  // 2ª Passagem em diante: Slides subsequentes para completar os 9 slots sem repetição
  for (let slideIdx = 0; slideIdx < maxSlides && tiles.length < 9; slideIdx++) {
    for (
      let pieceIdx = 0;
      pieceIdx < niche.pieces.length && tiles.length < 9;
      pieceIdx++
    ) {
      const piece = niche.pieces[pieceIdx];
      const list = piece.images ?? (piece.image ? [piece.image] : []);
      const src = list[slideIdx];
      if (!src) continue;

      const norm = normalizeSrc(src);
      if (
        EXCLUDED_DUPLICATE_GRID_TILES.has(src) ||
        seenSrc.has(src) ||
        seenNorm.has(norm)
      ) {
        continue;
      }

      seenSrc.add(src);
      seenNorm.add(norm);
      tiles.push({
        src,
        pieceIndex: pieceIdx,
        slideIndex: slideIdx,
        pieceType: piece.type,
      });
    }
  }

  // Fallback de segurança para garantir fechamento perfeito de 9 tiles
  if (tiles.length < 9) {
    for (
      let pieceIdx = 0;
      pieceIdx < niche.pieces.length && tiles.length < 9;
      pieceIdx++
    ) {
      const piece = niche.pieces[pieceIdx];
      const list = piece.images ?? (piece.image ? [piece.image] : []);
      for (
        let slideIdx = 0;
        slideIdx < list.length && tiles.length < 9;
        slideIdx++
      ) {
        const src = list[slideIdx];
        if (
          !src ||
          EXCLUDED_DUPLICATE_GRID_TILES.has(src) ||
          seenSrc.has(src)
        ) {
          continue;
        }
        seenSrc.add(src);
        tiles.push({
          src,
          pieceIndex: pieceIdx,
          slideIndex: slideIdx,
          pieceType: piece.type,
        });
      }
    }
  }

  return tiles;
}
