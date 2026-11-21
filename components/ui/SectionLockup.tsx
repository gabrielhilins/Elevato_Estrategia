interface SectionLockupProps {
  label: string;
  className?: string;
}

/** Cabeçalho de seção dos criativos: ELEVATO (itálico semibold) + RÓTULO em caixa-alta. */
export function SectionLockup({ label, className = "" }: SectionLockupProps) {
  return (
    <p className={`t-lockup ${className}`}>
      <span className="t-lockup__brand">ELEVATO</span>
      <span className="t-lockup__label">{label}</span>
    </p>
  );
}
