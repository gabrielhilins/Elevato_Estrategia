import type { FlagCode } from "@/data/onde-chegamos";

interface LocationFlagProps {
  code: FlagCode;
  className?: string;
}

/**
 * Bandeiras vetoriais (SVG) de alta nitidez para países (BR, EUA, PT)
 * e estados brasileiros (ES, RJ, MG), sem depender de emojis do sistema.
 */
export function LocationFlag({ code, className = "h-5 w-7" }: LocationFlagProps) {
  const baseClass = `shrink-0 overflow-hidden rounded-[4px] ring-1 ring-black/10 dark:ring-white/15 ${className}`;

  switch (code) {
    case "br":
      return (
        <svg viewBox="0 0 36 24" aria-hidden="true" className={baseClass}>
          <rect width="36" height="24" fill="#009B3A" />
          <polygon points="18,3 33,12 18,21 3,12" fill="#FFDF00" />
          <circle cx="18" cy="12" r="5.1" fill="#002776" />
          <path
            d="M13.2 11.1 C16.3 10.1, 20.1 10.7, 22.8 12.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );

    case "us":
      return (
        <svg viewBox="0 0 36 24" aria-hidden="true" className={baseClass}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <g fill="#B22234">
            <rect y="0" width="36" height="1.85" />
            <rect y="3.7" width="36" height="1.85" />
            <rect y="7.4" width="36" height="1.85" />
            <rect y="11.1" width="36" height="1.85" />
            <rect y="14.8" width="36" height="1.85" />
            <rect y="18.5" width="36" height="1.85" />
            <rect y="22.15" width="36" height="1.85" />
          </g>
          <rect width="15.2" height="12.95" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="2.6" cy="2.4" r="0.65" />
            <circle cx="5.8" cy="2.4" r="0.65" />
            <circle cx="9.0" cy="2.4" r="0.65" />
            <circle cx="12.2" cy="2.4" r="0.65" />
            <circle cx="4.2" cy="4.8" r="0.65" />
            <circle cx="7.4" cy="4.8" r="0.65" />
            <circle cx="10.6" cy="4.8" r="0.65" />
            <circle cx="2.6" cy="7.2" r="0.65" />
            <circle cx="5.8" cy="7.2" r="0.65" />
            <circle cx="9.0" cy="7.2" r="0.65" />
            <circle cx="12.2" cy="7.2" r="0.65" />
            <circle cx="4.2" cy="9.6" r="0.65" />
            <circle cx="7.4" cy="9.6" r="0.65" />
            <circle cx="10.6" cy="9.6" r="0.65" />
          </g>
        </svg>
      );

    case "pt":
      return (
        <svg viewBox="0 0 36 24" aria-hidden="true" className={baseClass}>
          <rect width="14.4" height="24" fill="#006600" />
          <rect x="14.4" width="21.6" height="24" fill="#D80027" />
          {/* Esfera armilar e escudo português */}
          <circle
            cx="14.4"
            cy="12"
            r="4.6"
            fill="none"
            stroke="#FFCC00"
            strokeWidth="1.2"
          />
          <line
            x1="10.3"
            y1="12"
            x2="18.5"
            y2="12"
            stroke="#FFCC00"
            strokeWidth="0.7"
          />
          <line
            x1="14.4"
            y1="7.8"
            x2="14.4"
            y2="16.2"
            stroke="#FFCC00"
            strokeWidth="0.7"
          />
          <path
            d="M12.1 9.5 H16.7 V12.5 C16.7 14 15.6 15 14.4 15.4 C13.2 15 12.1 14 12.1 12.5 Z"
            fill="#D80027"
            stroke="#FFCC00"
            strokeWidth="0.5"
          />
          <path
            d="M13 10.3 H15.8 V12.3 C15.8 13.2 15.1 13.8 14.4 14.1 C13.7 13.8 13 13.2 13 12.3 Z"
            fill="#FFFFFF"
          />
          <circle cx="14.4" cy="12" r="0.45" fill="#003399" />
          <circle cx="14.4" cy="11" r="0.35" fill="#003399" />
          <circle cx="14.4" cy="13" r="0.35" fill="#003399" />
          <circle cx="13.6" cy="12" r="0.35" fill="#003399" />
          <circle cx="15.2" cy="12" r="0.35" fill="#003399" />
        </svg>
      );

    case "es":
      return (
        <svg viewBox="0 0 36 24" aria-hidden="true" className={baseClass}>
          {/* Bandeira do Espírito Santo: Azul-celeste, Branco e Rosa */}
          <rect y="0" width="36" height="8" fill="#49A9E8" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#F28EB4" />
          {/* Representação minimalista da inscrição "TRABALHA E CONFIA" em azul */}
          <path
            d="M9.5 13.1 Q18 10.1 26.5 13.1"
            fill="none"
            stroke="#2478B8"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="1.6 1.2"
          />
        </svg>
      );

    case "rj":
      return (
        <svg viewBox="0 0 36 24" aria-hidden="true" className={baseClass}>
          {/* Bandeira do Estado do Rio de Janeiro: Esquartelada branco e azul-celeste */}
          <rect x="0" y="0" width="18" height="12" fill="#FFFFFF" />
          <rect x="18" y="0" width="18" height="12" fill="#57AFE6" />
          <rect x="0" y="12" width="18" height="12" fill="#57AFE6" />
          <rect x="18" y="12" width="18" height="12" fill="#FFFFFF" />
          {/* Brasão central estilizado */}
          <ellipse
            cx="18"
            cy="12"
            rx="3.2"
            ry="4.2"
            fill="#1D6EB5"
            stroke="#E5B82E"
            strokeWidth="0.9"
          />
          <path
            d="M15.4 13.2 Q18 10.6 20.6 13.2 L18 15.6 Z"
            fill="#2F9E44"
          />
          <circle cx="18" cy="9.9" r="0.85" fill="#F5D76E" />
        </svg>
      );

    case "mg":
      return (
        <svg viewBox="0 0 36 24" aria-hidden="true" className={baseClass}>
          {/* Bandeira de Minas Gerais: Fundo branco + triângulo equilátero vermelho */}
          <rect width="36" height="24" fill="#FFFFFF" />
          <polygon points="18,4.6 26.4,19.1 9.6,19.1" fill="#D51D29" />
        </svg>
      );
  }
}
