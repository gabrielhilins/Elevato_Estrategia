import Image from "next/image";

/** Seta diagonal da marca (↗) em traço grosso, herda `currentColor`. */
export function FrameArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.8}
      strokeLinecap="square"
      className={className}
    >
      <path d="M6 18L18 6M8.5 6H18v9.5" />
    </svg>
  );
}

/** Faixa superior dos criativos: seta à esquerda e assinatura `elevato®` à direita. */
export function FrameTop() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-between text-current"
    >
      <FrameArrow className="h-5 w-5 sm:h-6 sm:w-6" />
      <span className="text-[0.8125rem] font-semibold tracking-[-0.01em] sm:text-[0.875rem]">
        elevato®
      </span>
    </div>
  );
}

interface FrameBottomProps {
  center: string;
  right: string;
}

/** Faixa inferior dos criativos: logo · segmento · ano, separada por um filete de 1px. */
export function FrameBottom({ center, right }: FrameBottomProps) {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-t border-[var(--hairline-night)] pt-5 text-[0.75rem] sm:text-[0.8125rem]"
    >
      <Image
        src="/img/marca/Logo 2 dark.svg"
        alt=""
        width={260}
        height={74}
        className="h-5 w-auto select-none justify-self-start object-contain sm:h-6"
      />
      <span className="text-center text-[var(--text-on-night-soft)]">{center}</span>
      <span className="tnum justify-self-end font-semibold">{right}</span>
    </div>
  );
}
