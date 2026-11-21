import type { Metadata } from "next";
import { AllVideosGrid } from "@/components/sections/AllVideosGrid";

export const metadata: Metadata = {
  title: "Vídeos | Elevato Estratégia",
  description: "Acervo de produções audiovisuais da Elevato Estratégia.",
};

export default function VideosPage() {
  return (
    <main className="flex-1 bg-canvas">
      <AllVideosGrid />
    </main>
  );
}
