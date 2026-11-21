import type { HTMLAttributes } from "react";

interface SectionTitleProps
  extends Omit<HTMLAttributes<HTMLHeadingElement>, "children"> {
  children: string;
}

/**
 * H2 padrão das seções: frase em caixa normal com a última palavra em itálico roxo
 * (estilo `.t-h2` / `.t-em` em globals.css — ajuste central do visual dos títulos).
 */
export function SectionTitle({
  children,
  className = "",
  ...rest
}: SectionTitleProps) {
  const words = children.trim().split(/\s+/);
  const emphasis = words.pop() ?? "";
  const lead = words.join(" ");

  return (
    <h2 className={`t-h2 ${className}`} {...rest}>
      {lead ? `${lead} ` : null}
      <em className="t-em">{emphasis}</em>
    </h2>
  );
}
