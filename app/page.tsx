import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Videos } from "@/components/sections/Videos";
import { Servicos } from "@/components/sections/Servicos";
import { Resultados } from "@/components/sections/Resultados";
import { Sobre } from "@/components/sections/Sobre";
import { OndeChegamos } from "@/components/sections/OndeChegamos";
import { Portfolio } from "@/components/sections/Portfolio";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { Posicionamento } from "@/components/sections/Posicionamento";
import { CTA } from "@/components/sections/CTA";
import { Fundadores } from "@/components/sections/Fundadores";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Videos />
        <Servicos />
        <Resultados />
        <Sobre />
        <OndeChegamos />
        <Portfolio />
        <Posicionamento />
        <Depoimentos />
        <CTA />
        <Fundadores />
      </main>
      <Footer />
    </>
  );
}
