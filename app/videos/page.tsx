import type { Metadata } from "next";
import { AllVideosGrid } from "@/components/sections/AllVideosGrid";
import { Footer } from "@/components/layout/Footer";
import { NavbarSecundario } from "@/components/layout/NavbarSecundario";

export const metadata: Metadata = {
  title: "Vídeos para redes sociais e institucionais",
  description:
    "Vídeos produzidos pela equipe própria da Elevato Estratégia, em Vitória (ES), para posicionar marcas e gerar resultados nas redes sociais.",
  alternates: { canonical: "/videos" },
  openGraph: {
    url: "/videos",
    title: "Vídeos | Elevato Estratégia",
  },
};

export default function VideosPage() {
  return (
    <>
      <NavbarSecundario />
      <main className="flex-1 bg-canvas">
        <AllVideosGrid />
      </main>
      <Footer hideGrid backToHome />
    </>
  );
}
