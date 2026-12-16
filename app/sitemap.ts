import type { MetadataRoute } from "next";

const SITE_URL = "https://www.elevatoagencia.com.br";

// Data fixa da última atualização de conteúdo. Atualize ao publicar mudanças
// relevantes: um lastModified que muda a cada visita faz o Google ignorar o campo.
const LAST_UPDATED = new Date("2026-12-16");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/contato`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/videos`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/politica-de-privacidade`,
      lastModified: LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
