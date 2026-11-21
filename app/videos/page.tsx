import type { Metadata } from "next";
import { AllVideosGrid } from "@/components/sections/AllVideosGrid";
import { Footer } from "@/components/layout/Footer";
import { NavbarSecundario } from "@/components/layout/NavbarSecundario";

export const metadata: Metadata = {
  title: "Vídeos | Elevato Estratégia",
  description: "Vídeos produzidos para posicionar e gerar resultados para nossos clientes.",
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
