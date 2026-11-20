import Image from "next/image";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export function DevelopedBy() {
  return (
    <div
      className={`${quicksand.className} flex items-center justify-center gap-2.5 text-[12px] tracking-[0.15em] lg:justify-end`}
    >
      <span className="italic uppercase text-primary/40">desenvolvido por</span>
      <a
        href="https://ggabstechdesign.com.br"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visite o site da GGABS Tech & Design"
        className="flex items-center transition-all duration-500 hover:-translate-y-1"
      >
        <Image
          src="/img/ggabs/GGABS.webp"
          alt="Logo GGABS"
          width={75}
          height={75}
          className="h-6 w-auto brightness-0 dark:invert"
          style={{ width: "auto", height: "24px" }}
          unoptimized
        />
      </a>
    </div>
  );
}
