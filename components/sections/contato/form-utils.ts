export type FieldKey =
  | "nome"
  | "whatsapp"
  | "email"
  | "empresa"
  | "faturamento"
  | "segmento"
  | "segmentoOutro";

export interface ToastState {
  id: number;
  type: "error" | "warning" | "info";
  title: string;
  message: string;
}

const INPUT_BASE_CLASS =
  "w-full rounded-xl border bg-transparent px-4.5 font-sans text-[0.9375rem] text-white placeholder:text-white/35 outline-none transition-[border-color,background-color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none";

const INPUT_NORMAL_CLASS =
  "border-white/16 hover:border-white/32 focus:border-[#A855FF] focus:bg-white/[0.03]";

const INPUT_ERROR_CLASS =
  "border-rose-400/80 focus:border-rose-400 focus:bg-rose-500/[0.04]";

const OPTION_BASE_CLASS =
  "cursor-pointer rounded-xl border bg-transparent outline-none transition-[border-color,background-color,color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none focus-visible:border-[#D9C7FF]";

const MODAL_INPUT_BASE_CLASS =
  "w-full rounded-lg border bg-canvas px-3.5 font-sans text-[0.875rem] text-primary placeholder:text-muted outline-none transition-[border-color,background-color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none dark:bg-surface-alt/60";

const MODAL_INPUT_NORMAL_CLASS =
  "border-border-strong hover:border-brand/45 focus:border-brand focus:bg-surface dark:hover:border-brand-accent/55 dark:focus:border-brand-accent dark:focus:bg-surface-alt";

const MODAL_INPUT_ERROR_CLASS =
  "border-rose-500/80 bg-rose-500/[0.04] focus:border-rose-500 dark:border-rose-400/80";

const MODAL_OPTION_BASE_CLASS =
  "cursor-pointer rounded-xl border outline-none transition-[border-color,background-color,color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none focus-visible:border-brand dark:focus-visible:border-brand-lilac";

export interface ContatoFormStyles {
  inputBaseClass: string;
  inputNormalClass: string;
  inputErrorClass: string;
  optionBaseClass: string;
  inputHeightClass: string;
  labelClass: string;
  numClass: string;
  errorTextClass: string;
  optionIdleClass: string;
  optionSelectedClass: string;
}

export function getContatoFormStyles(isModalMode: boolean): ContatoFormStyles {
  return {
    inputBaseClass: isModalMode ? MODAL_INPUT_BASE_CLASS : INPUT_BASE_CLASS,
    inputNormalClass: isModalMode ? MODAL_INPUT_NORMAL_CLASS : INPUT_NORMAL_CLASS,
    inputErrorClass: isModalMode ? MODAL_INPUT_ERROR_CLASS : INPUT_ERROR_CLASS,
    optionBaseClass: isModalMode ? MODAL_OPTION_BASE_CLASS : OPTION_BASE_CLASS,
    inputHeightClass: isModalMode ? "h-[40px] sm:h-[42px]" : "h-[50px] sm:h-[52px]",
    labelClass: isModalMode
      ? "mb-1.5 flex items-center gap-1.5 font-sans text-[0.8125rem] font-medium text-primary"
      : "mb-2.5 flex items-center gap-2 font-sans text-[0.9375rem] font-medium text-[#F7F7F5]",
    numClass: isModalMode
      ? "tnum text-xs font-semibold text-brand dark:text-brand-lilac"
      : "tnum text-xs font-semibold text-brand-accent",
    errorTextClass: isModalMode
      ? "mt-2 font-sans text-xs text-rose-600 dark:text-rose-300"
      : "mt-2 font-sans text-xs text-rose-300",
    optionIdleClass: isModalMode
      ? "border-border-subtle bg-canvas/70 text-primary/85 hover:border-brand/40 hover:bg-brand-soft/60 hover:text-primary dark:bg-surface-alt/50 dark:hover:border-brand-accent/50"
      : "border-white/14 text-[#F7F7F5]/80 hover:border-white/32 hover:text-white",
    optionSelectedClass: isModalMode
      ? "border-brand bg-brand-soft text-brand font-semibold dark:border-brand-accent dark:bg-brand/20 dark:text-white"
      : "border-[#A855FF] bg-brand/15 text-white",
  };
}

/**
 * Formata número de WhatsApp brasileiro com máscara (DD) 9XXXX-XXXX ou (DD) XXXX-XXXX.
 * Caso o usuário cole com DDI +55 (12 ou 13 dígitos), remove o prefixo 55 automaticamente.
 */
export function formatWhatsAppMask(rawValue: string): string {
  let digits = rawValue.replace(/\D/g, "");

  if (
    (digits.length === 12 || digits.length === 13) &&
    digits.startsWith("55")
  ) {
    digits = digits.slice(2);
  }

  digits = digits.slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidWhatsApp(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 || digits.length === 11;
}

export interface ContatoFormValues {
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  faturamento: string;
  segmento: string;
  segmentoOutro: string;
}

export function validateContatoForm(values: ContatoFormValues): {
  errors: Partial<Record<FieldKey, string>>;
  firstErrorKey: FieldKey | null;
} {
  const errors: Partial<Record<FieldKey, string>> = {};
  let firstErrorKey: FieldKey | null = null;

  const registerError = (key: FieldKey, msg: string) => {
    errors[key] = msg;
    if (!firstErrorKey) firstErrorKey = key;
  };

  if (values.nome.trim().length < 2) {
    registerError("nome", "Informe o seu nome para continuarmos.");
  }
  if (!isValidWhatsApp(values.whatsapp)) {
    registerError(
      "whatsapp",
      "Informe um WhatsApp válido com DDD. Ex.: (27) 99999-9999.",
    );
  }
  if (!isValidEmail(values.email)) {
    registerError("email", "Informe um endereço de e-mail válido.");
  }
  if (values.empresa.trim().length < 2) {
    registerError("empresa", "Informe o nome da sua empresa.");
  }
  if (!values.faturamento) {
    registerError(
      "faturamento",
      "Selecione a sua média de faturamento mensal.",
    );
  }
  if (!values.segmento) {
    registerError("segmento", "Selecione o seu segmento de atuação.");
  } else if (
    values.segmento === "Outro" &&
    values.segmentoOutro.trim().length < 2
  ) {
    registerError(
      "segmentoOutro",
      "Especifique qual é o segmento da sua empresa.",
    );
  }

  return { errors, firstErrorKey };
}
