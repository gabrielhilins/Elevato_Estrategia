export interface FormOptionItem {
  value: string;
  label: string;
}

export const FATURAMENTO_OPTIONS: ReadonlyArray<FormOptionItem> = [
  { value: "De R$60 mil - R$100 mil", label: "De R$60 mil - R$100 mil" },
  { value: "De R$100 mil - R$500 mil", label: "De R$100 mil - R$500 mil" },
  { value: "De R$500 mil - R$1 milhão", label: "De R$500 mil - R$1 milhão" },
  { value: "De R$1 milhão - R$5 milhões", label: "De R$1 milhão - R$5 milhões" },
  { value: "De R$5 milhões - R$10 milhões", label: "De R$5 milhões - R$10 milhões" },
  { value: "Mais de R$10 milhões", label: "Mais de R$10 milhões" },
];

export const SEGMENTO_OPTIONS: ReadonlyArray<FormOptionItem> = [
  { value: "Clínica/Consultório", label: "Clínica/Consultório" },
  { value: "E-commerce", label: "E-commerce" },
  { value: "Educação", label: "Educação" },
  { value: "Finanças", label: "Finanças" },
  { value: "Food service", label: "Food service" },
  { value: "Franquia", label: "Franquia" },
  { value: "Imobiliária", label: "Imobiliária" },
  { value: "Indústria", label: "Indústria" },
  { value: "Instituto", label: "Instituto" },
  { value: "SAAS", label: "SAAS" },
  { value: "Serviço", label: "Serviço" },
  { value: "Varejo", label: "Varejo" },
  { value: "Outro", label: "Outro" },
];
