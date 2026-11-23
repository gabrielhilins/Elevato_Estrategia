export interface FormOptionItem {
  code?: string;
  value: string;
  label: string;
}

export const SEGMENTO_OPTIONS: ReadonlyArray<FormOptionItem> = [
  { code: "A", value: "Clínica/Saúde", label: "Clínica/Saúde" },
  {
    code: "B",
    value: "Imobiliária/Corretor de imóveis",
    label: "Imobiliária/Corretor de imóveis",
  },
  { code: "C", value: "Advocacia", label: "Advocacia" },
  { code: "D", value: "Seguros/Consórcios", label: "Seguros/Consórcios" },
  { code: "E", value: "Alimentação", label: "Alimentação" },
  {
    code: "F",
    value: "Comércio (Varejo ou Atacado)",
    label: "Comércio (Varejo ou Atacado)",
  },
  { code: "G", value: "Hotelaria e viagens", label: "Hotelaria e viagens" },
  {
    code: "H",
    value: "Indústria e tecnologia",
    label: "Indústria e tecnologia",
  },
  { code: "I", value: "Outros", label: "Outros" },
];

export const OBJETIVO_OPTIONS: ReadonlyArray<FormOptionItem> = [
  {
    code: "A",
    value: "Gestão de redes sociais e produção de conteúdo",
    label: "Gestão de redes sociais e produção de conteúdo",
  },
  {
    code: "B",
    value: "Produção mensal de vídeos",
    label: "Produção mensal de vídeos",
  },
  {
    code: "C",
    value: "Planejamento estratégico de redes sociais",
    label: "Planejamento estratégico de redes sociais",
  },
  {
    code: "D",
    value: "Branding, rebranding ou naming",
    label: "Branding, rebranding ou naming",
  },
  { code: "E", value: "Identidade visual", label: "Identidade visual" },
  {
    code: "F",
    value: "Site ou landing page",
    label: "Site ou landing page",
  },
  {
    code: "G",
    value: "Produção de conteúdo para stories",
    label: "Produção de conteúdo para stories",
  },
  { code: "H", value: "Cobertura de eventos", label: "Cobertura de eventos" },
  {
    code: "I",
    value: "Ainda tenho dúvidas sobre o que preciso",
    label: "Ainda tenho dúvidas sobre o que preciso",
  },
];

export const FATURAMENTO_OPTIONS: ReadonlyArray<FormOptionItem> = [
  {
    value: "De R$ 60 mil a R$ 100 mil por mês",
    label: "De R$ 60 mil a R$ 100 mil por mês",
  },
  {
    value: "De R$ 100 mil a R$ 500 mil por mês",
    label: "De R$ 100 mil a R$ 500 mil por mês",
  },
  {
    value: "Mais de R$ 1 milhão por mês",
    label: "Mais de R$ 1 milhão por mês",
  },
];

export const CARGO_OPTIONS: ReadonlyArray<FormOptionItem> = [
  { value: "Proprietário/Fundador", label: "Proprietário/Fundador" },
  { value: "CEO", label: "CEO" },
  { value: "Gerente", label: "Gerente" },
  { value: "Supervisor", label: "Supervisor" },
  { value: "Coordenador", label: "Coordenador" },
];
