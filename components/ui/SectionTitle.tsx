import type { HTMLAttributes } from "react";

interface SectionTitleProps
  extends Omit<HTMLAttributes<HTMLHeadingElement>, "children"> {
  children: string;
}

/**
 * H2 padrão das seções: título inteiro em itálico roxo
 * (estilo `.t-h2` em globals.css — ajuste central do visual dos títulos).
 */
export function SectionTitle({
  children,
  className = "",
  ...rest
}: SectionTitleProps) {
  return (
    <h2
      className={`t-h2 font-semibold italic tracking-[-0.035em] text-brand-vivid ${className}`}
      {...rest}
    >
      {children}
    </h2>
  );
}
