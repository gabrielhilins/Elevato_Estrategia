export interface VideoWork {
  id: string;
  videoUrl: string;
  poster: string;
  orientation?: "portrait" | "landscape";
  title?: string;
  category?: "vertical" | "institucional";
}

export const VIDEO_WORKS: VideoWork[] = [
  {
    id: "evento-video-01",
    videoUrl: "/video/hero/destaque/evento-video-01.webm",
    poster: "/img/videos/hero/evento-video-01.webp",
  },
  {
    id: "video-bendito-fit-copa-do-mundo-1",
    videoUrl: "/video/hero/destaque/video-bendito-fit-copa-do-mundo-1.webm",
    poster: "/img/videos/hero/video-bendito-fit-copa-do-mundo-1.webp",
  },
  {
    id: "giovanna-ilha-trindade",
    videoUrl: "/video/hero/destaque/giovanna-ilha-trindade.webm",
    poster: "/img/videos/hero/giovanna-ilha-trindade.webp",
  },
  {
    id: "video-01-1",
    videoUrl: "/video/hero/destaque/video-01-1.webm",
    poster: "/img/videos/hero/video-01-1.webp",
  },
  {
    id: "conceitual-sofa-morada",
    videoUrl: "/video/hero/destaque/conceitual-sofa-morada.webm",
    poster: "/img/videos/hero/conceitual-sofa-morada.webp",
  },
  {
    id: "roteiro-4-2-1",
    videoUrl: "/video/hero/destaque/roteiro-4-2-1.webm",
    poster: "/img/videos/hero/roteiro-4-2-1.webp",
  },
  {
    id: "oculos-colcci",
    videoUrl: "/video/hero/destaque/oculos-colcci.webm",
    poster: "/img/videos/hero/oculos-colcci.webp",
  },
  {
    id: "video-2-1",
    videoUrl: "/video/hero/destaque/video-2-1.webm",
    poster: "/img/videos/hero/video-2-1.webp",
  },
  {
    id: "dra-juliana-video-04",
    videoUrl: "/video/hero/destaque/dra-juliana-video-04.webm",
    poster: "/img/videos/hero/dra-juliana-video-04.webp",
  },
  {
    id: "video-storytelling-tropeiro-2",
    videoUrl: "/video/hero/destaque/video-storytelling-tropeiro-2.webm",
    poster: "/img/videos/hero/video-storytelling-tropeiro-2.webp",
  },
  {
    id: "reforma-tributaria-o-que-observar-para-2027-1",
    videoUrl: "/video/hero/destaque/reforma-tributaria-o-que-observar-para-2027-1.webm",
    poster: "/img/videos/hero/reforma-tributaria-o-que-observar-para-2027-1.webp",
  },
  {
    id: "black-novembro",
    videoUrl: "/video/hero/destaque/black-novembro.webm",
    poster: "/img/videos/hero/black-novembro.webp",
  },
  {
    id: "natal",
    videoUrl: "/video/hero/destaque/natal.webm",
    poster: "/img/videos/hero/natal.webp",
  },
  {
    id: "video-6-fashion-film-4-1",
    videoUrl: "/video/hero/destaque/video-6-fashion-film-4-1.webm",
    poster: "/img/videos/hero/video-6-fashion-film-4-1.webp",
  },
  {
    id: "as-perguntas-que-mais-recebo-no-whatsapp-respondidas-rapido",
    videoUrl: "/video/hero/destaque/as-perguntas-que-mais-recebo-no-whatsapp-respondidas-rapido.webm",
    poster: "/img/videos/hero/as-perguntas-que-mais-recebo-no-whatsapp-respondidas-rapido.webp",
  },
  {
    id: "23-09-1",
    videoUrl: "/video/hero/destaque/23-09-1.webm",
    poster: "/img/videos/hero/23-09-1.webp",
  },
];

export const OTHER_VIDEO_WORKS: VideoWork[] = [
  {
    id: "15-dias-que-antecedem-a-obra",
    videoUrl: "/video/hero/outros/15-dias-que-antecedem-a-obra.webm",
    poster: "/img/videos/hero/15-dias-que-antecedem-a-obra.webp",
  },
  {
    id: "3-sinais-de-que-sua-empresa-precisa-rever-os-beneficios-1",
    videoUrl: "/video/hero/outros/3-sinais-de-que-sua-empresa-precisa-rever-os-beneficios-1.webm",
    poster: "/img/videos/hero/3-sinais-de-que-sua-empresa-precisa-rever-os-beneficios-1.webp",
  },
  {
    id: "car-treiner-janeiro-video-01",
    videoUrl: "/video/hero/outros/car-treiner-janeiro-video-01.webm",
    poster: "/img/videos/hero/car-treiner-janeiro-video-01.webp",
  },
  {
    id: "studio",
    videoUrl: "/video/hero/outros/studio.webm",
    poster: "/img/videos/hero/studio.webp",
  },
  {
    id: "video-1-1",
    videoUrl: "/video/hero/outros/video-1-1.webm",
    poster: "/img/videos/hero/video-1-1.webp",
  },
  {
    id: "video-1-1-2",
    videoUrl: "/video/hero/outros/video-1-1-2.webm",
    poster: "/img/videos/hero/video-1-1-2.webp",
  },
];

export const INSTITUCIONAL_VIDEO_WORKS: VideoWork[] = [
  {
    id: "institucional-emedia",
    videoUrl: "/video/horizontal/institucional-horizontal.webm",
    poster: "/img/videos/horizontal/institucional-horizontal.webp",
    orientation: "landscape",
    title: "Institucional - Rede Emedia",
    category: "institucional",
  },
  {
    id: "oticas-fiorese-dia-das-maes",
    videoUrl: "/video/horizontal/oticas-fiorese-dia-das-maes.webm",
    poster: "/img/videos/horizontal/oticas-fiorese-dia-das-maes-capa.webp",
    orientation: "landscape",
    title: "Campanha Dia das Mães - Óticas Fiorese",
    category: "institucional",
  },
];

export const ALL_VIDEO_WORKS: VideoWork[] = [
  ...VIDEO_WORKS,
  ...OTHER_VIDEO_WORKS,
];
