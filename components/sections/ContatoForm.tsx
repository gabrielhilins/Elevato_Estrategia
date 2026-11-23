"use client";

import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useModalScrollLock } from "@/components/scroll/useModalScrollLock";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiHome,
  FiX,
} from "react-icons/fi";
import {
  CARGO_OPTIONS,
  FATURAMENTO_OPTIONS,
  OBJETIVO_OPTIONS,
  SEGMENTO_OPTIONS,
} from "@/data/form";
import type { ServiceItem } from "@/data/servicos";

const INPUT_BASE_CLASS =
  "w-full rounded-xl border bg-transparent px-4.5 font-sans text-[0.9375rem] text-white placeholder:text-white/35 outline-none transition-[border-color,background-color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none";

const INPUT_NORMAL_CLASS =
  "border-white/16 hover:border-white/32 focus:border-[#A855FF] focus:bg-white/[0.03]";

const INPUT_ERROR_CLASS =
  "border-rose-400/80 focus:border-rose-400 focus:bg-rose-500/[0.04]";

const OPTION_BASE_CLASS =
  "cursor-pointer rounded-xl border bg-transparent outline-none transition-[border-color,background-color,color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none focus-visible:border-[#D9C7FF]";

const MODAL_INPUT_BASE_CLASS =
  "w-full rounded-xl border bg-canvas px-4.5 font-sans text-[0.9375rem] text-primary placeholder:text-muted outline-none transition-[border-color,background-color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none dark:bg-surface-alt/60";

const MODAL_INPUT_NORMAL_CLASS =
  "border-border-strong hover:border-brand/45 focus:border-brand focus:bg-surface dark:hover:border-brand-accent/55 dark:focus:border-brand-accent dark:focus:bg-surface-alt";

const MODAL_INPUT_ERROR_CLASS =
  "border-rose-500/80 bg-rose-500/[0.04] focus:border-rose-500 dark:border-rose-400/80";

const MODAL_OPTION_BASE_CLASS =
  "cursor-pointer rounded-xl border outline-none transition-[border-color,background-color,color] duration-200 ease-[var(--ease-elevato)] focus:outline-none focus-visible:outline-none focus-visible:border-brand dark:focus-visible:border-brand-lilac";

type FieldKey =
  | "nome"
  | "whatsapp"
  | "email"
  | "instagram"
  | "segmento"
  | "segmentoOutro"
  | "objetivos"
  | "faturamento"
  | "cargo";

interface ToastState {
  id: number;
  type: "error" | "warning" | "info";
  title: string;
  message: string;
}

/**
 * Formata número de WhatsApp brasileiro com máscara (DD) 9XXXX-XXXX ou (DD) XXXX-XXXX.
 * Caso o usuário cole com DDI +55 (12 ou 13 dígitos), remove o prefixo 55 automaticamente.
 */
function formatWhatsAppMask(rawValue: string): string {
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

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidWhatsApp(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 || digits.length === 11;
}

export interface ContatoFormProps {
  selectedService?: ServiceItem;
  onCloseModal?: () => void;
}

export function ContatoForm({
  selectedService,
  onCloseModal,
}: ContatoFormProps = {}) {
  const formId = useId();
  const lenis = useLenis();
  const isModalMode = Boolean(selectedService);

  // Garante que a página /contato sempre inicie no topo sem interpolação de scroll
  useLayoutEffect(() => {
    if (isModalMode) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [lenis, isModalMode]);

  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [instagram, setInstagram] = useState("");
  const [segmento, setSegmento] = useState("");
  const [segmentoOutro, setSegmentoOutro] = useState("");
  const [objetivos, setObjetivos] = useState<string[]>([]);
  const [faturamento, setFaturamento] = useState("");
  const [cargo, setCargo] = useState("");

  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const fieldRefs = useRef<Partial<Record<FieldKey, HTMLElement | null>>>({});
  const outroInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback(
    (
      title: string,
      message: string,
      type: ToastState["type"] = "warning",
    ) => {
      setToast({
        id: Date.now(),
        type,
        title,
        message,
      });
    },
    [],
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (segmento === "Outros") {
      const raf = window.requestAnimationFrame(() => {
        outroInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [segmento]);

  useModalScrollLock(!isModalMode && isSuccessModalOpen);

  useEffect(() => {
    if (!isSuccessModalOpen || isModalMode) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSuccessModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSuccessModalOpen, isModalMode]);

  const clearFieldError = useCallback((key: FieldKey) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const toggleObjetivo = useCallback(
    (value: string) => {
      clearFieldError("objetivos");
      setObjetivos((prev) =>
        prev.includes(value)
          ? prev.filter((item) => item !== value)
          : [...prev, value],
      );
    },
    [clearFieldError],
  );

  const scrollToField = useCallback((key: FieldKey) => {
    const target = fieldRefs.current[key];
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "center" });

    if (target instanceof HTMLInputElement) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 280);
    } else {
      const innerInput = target.querySelector("input");
      if (innerInput) {
        window.setTimeout(
          () => innerInput.focus({ preventScroll: true }),
          280,
        );
      }
    }
  }, []);

  const resetForm = useCallback(() => {
    setNome("");
    setWhatsapp("");
    setEmail("");
    setInstagram("");
    setSegmento("");
    setSegmentoOutro("");
    setObjetivos([]);
    setFaturamento("");
    setCargo("");
    setErrors({});
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const newErrors: Partial<Record<FieldKey, string>> = {};
    let firstErrorKey: FieldKey | null = null;

    const registerError = (key: FieldKey, msg: string) => {
      newErrors[key] = msg;
      if (!firstErrorKey) firstErrorKey = key;
    };

    if (nome.trim().length < 2) {
      registerError("nome", "Informe o seu nome para continuarmos.");
    }

    if (!isValidWhatsApp(whatsapp)) {
      registerError(
        "whatsapp",
        "Informe um WhatsApp válido com DDD. Ex.: (27) 99999-9999.",
      );
    }

    if (!isValidEmail(email)) {
      registerError("email", "Informe um endereço de e-mail válido.");
    }

    if (instagram.trim().length < 2) {
      registerError(
        "instagram",
        "Informe o @ ou link do Instagram da sua empresa.",
      );
    }

    if (!segmento) {
      registerError("segmento", "Selecione o segmento da sua empresa.");
    } else if (segmento === "Outros" && segmentoOutro.trim().length < 2) {
      registerError(
        "segmentoOutro",
        "Especifique qual é o segmento da sua empresa.",
      );
    }

    if (!isModalMode && objetivos.length === 0) {
      registerError(
        "objetivos",
        "Selecione ao menos uma solução que você busca com a Elevato.",
      );
    }

    if (!faturamento) {
      registerError(
        "faturamento",
        "Selecione a faixa de faturamento médio mensal da empresa.",
      );
    }

    if (!cargo) {
      registerError("cargo", "Selecione a opção que melhor descreve seu cargo.");
    }

    if (firstErrorKey) {
      setErrors(newErrors);
      scrollToField(firstErrorKey);
      showToast(
        "Campos pendentes no formulário",
        newErrors[firstErrorKey] ||
          "Verifique os campos destacados antes de enviar.",
        "warning",
      );
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: nome.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          instagram: instagram.trim(),
          segmento,
          segmentoOutro:
            segmento === "Outros" ? segmentoOutro.trim() : undefined,
          servicoInteresse: selectedService?.name,
          objetivos: selectedService ? [selectedService.name] : objetivos,
          faturamento,
          cargo,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok) {
        showToast(
          "Não foi possível enviar",
          data.error ||
            "Ocorreu uma instabilidade ao enviar sua solicitação. Tente novamente.",
          "error",
        );
        return;
      }

      setToast(null);
      setIsSuccessModalOpen(true);
      resetForm();
    } catch {
      showToast(
        "Falha na conexão",
        "Não foi possível conectar ao servidor. Verifique sua internet e tente novamente.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass = isModalMode ? MODAL_INPUT_BASE_CLASS : INPUT_BASE_CLASS;
  const inputNormalClass = isModalMode
    ? MODAL_INPUT_NORMAL_CLASS
    : INPUT_NORMAL_CLASS;
  const inputErrorClass = isModalMode
    ? MODAL_INPUT_ERROR_CLASS
    : INPUT_ERROR_CLASS;
  const optionBaseClass = isModalMode
    ? MODAL_OPTION_BASE_CLASS
    : OPTION_BASE_CLASS;
  const labelClass = isModalMode
    ? "mb-2.5 flex items-center gap-2 font-sans text-[0.9375rem] font-medium text-primary"
    : "mb-2.5 flex items-center gap-2 font-sans text-[0.9375rem] font-medium text-[#F7F7F5]";
  const numClass = isModalMode
    ? "tnum text-xs font-semibold text-brand dark:text-brand-lilac"
    : "tnum text-xs font-semibold text-brand-accent";
  const errorTextClass = isModalMode
    ? "mt-2 font-sans text-xs text-rose-600 dark:text-rose-300"
    : "mt-2 font-sans text-xs text-rose-300";
  const optionIdleClass = isModalMode
    ? "border-border-subtle bg-canvas/70 text-primary/85 hover:border-brand/40 hover:bg-brand-soft/60 hover:text-primary dark:bg-surface-alt/50 dark:hover:border-brand-accent/50"
    : "border-white/14 text-[#F7F7F5]/80 hover:border-white/32 hover:text-white";
  const optionSelectedClass = isModalMode
    ? "border-brand bg-brand-soft text-brand font-semibold dark:border-brand-accent dark:bg-brand/20 dark:text-white"
    : "border-[#A855FF] bg-brand/15 text-white";

  return (
    <>
      {/* ==================== TOAST NOTIFICATION ==================== */}
      <div
        aria-live="assertive"
        className="pointer-events-none fixed inset-x-4 bottom-5 z-[120] flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-end"
      >
        {toast && (
          <div
            role="alert"
            className={`pointer-events-auto flex w-full max-w-[420px] items-start gap-3.5 rounded-2xl border p-4 text-left backdrop-blur-2xl transition-all duration-300 ${
              isModalMode
                ? toast.type === "error"
                  ? "border-rose-500/40 bg-surface text-primary shadow-[0_18px_42px_-12px_rgba(8,8,10,0.22)] dark:bg-[#1B0D24]/95 dark:text-[#F7F7F5]"
                  : "border-brand/35 bg-surface text-primary shadow-[0_18px_42px_-12px_rgba(8,8,10,0.22)] dark:border-brand-accent/55 dark:bg-[#180D32]/95 dark:text-[#F7F7F5]"
                : toast.type === "error"
                  ? "border-rose-400/45 bg-[#1B0D24]/95 text-[#F7F7F5] shadow-[0_22px_54px_-12px_rgba(0,0,0,0.8)]"
                  : "border-brand-accent/60 bg-[#180D32]/95 text-[#F7F7F5] shadow-[0_22px_54px_-12px_rgba(0,0,0,0.8)]"
            }`}
          >
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                toast.type === "error"
                  ? isModalMode
                    ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                    : "bg-rose-500/20 text-rose-300"
                  : isModalMode
                    ? "bg-brand-soft text-brand dark:text-[#D9C7FF]"
                    : "bg-brand/25 text-[#D9C7FF]"
              }`}
            >
              <FiAlertCircle className="h-4 w-4" />
            </span>

            <div className="min-w-0 flex-1">
              <p
                className={`font-display text-[0.875rem] font-semibold leading-snug ${
                  isModalMode ? "text-primary" : "text-white"
                }`}
              >
                {toast.title}
              </p>
              <p
                className={`mt-0.5 font-sans text-[0.8125rem] leading-relaxed ${
                  isModalMode
                    ? "text-secondary"
                    : "text-[var(--text-on-night-soft)]"
                }`}
              >
                {toast.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Fechar aviso"
              className={`inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                isModalMode
                  ? "text-muted hover:bg-canvas-alt hover:text-primary"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* ==================== CONFIRMAÇÃO INLINE QUANDO EM MODAL ==================== */}
      {isModalMode && isSuccessModalOpen ? (
        <div className="flex flex-col items-center py-6 text-center sm:py-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/30 bg-brand-soft text-brand shadow-[0_0_28px_-6px_rgba(108,43,255,0.35)] dark:border-brand-accent/45 dark:bg-brand/25 dark:text-[#D9C7FF]">
            <FiCheckCircle className="h-8 w-8" />
          </div>

          <h3 className="mt-6 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-primary sm:text-[1.75rem]">
            Sua solicitação foi enviada!
          </h3>

          <p className="mt-3 max-w-[46ch] font-sans text-[0.9375rem] leading-[1.65] text-secondary sm:text-[1rem]">
            Recebemos seu diagnóstico para o{" "}
            <strong className="font-semibold text-primary">
              {selectedService?.name}
            </strong>
            . Nas próximas horas, nossa equipe entrará em contato por ligação ou
            WhatsApp para dar continuidade ao seu atendimento.
          </p>

          <button
            type="button"
            onClick={() => {
              setIsSuccessModalOpen(false);
              onCloseModal?.();
            }}
            className="mt-8 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full bg-brand px-8 py-3 font-sans text-[0.875rem] font-semibold text-on-brand shadow-[0_10px_24px_-8px_rgba(108,43,255,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover"
          >
            Fechar
          </button>
        </div>
      ) : (
      <div className={isModalMode ? "relative w-full" : "relative mx-auto w-full max-w-[940px]"}>
        <form
          id={formId}
          noValidate
          onSubmit={handleSubmit}
          className={
            isModalMode
              ? "relative"
              : "relative overflow-hidden rounded-[24px] border border-white/15 bg-transparent p-6 sm:rounded-[28px] sm:p-10 lg:p-12"
          }
        >
          {/* Seta oficial em marca d'água centralizada no formulário (apenas na rota /contato) */}
          {!isModalMode && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center select-none overflow-hidden"
            >
              <Image
                src="/img/marca/setinha branca.svg"
                alt=""
                width={620}
                height={620}
                className="h-[340px] w-[340px] object-contain opacity-[0.04] sm:h-[500px] sm:w-[500px] lg:h-[620px] lg:w-[620px]"
              />
            </div>
          )}

          {/* Filete especular superior sutil (apenas na rota /contato) */}
          {!isModalMode && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent"
            />
          )}

          {/* ==========================================================================
              SEÇÃO 1 — IDENTIFICAÇÃO (Perguntas 1 a 5)
             ========================================================================== */}
          <section aria-labelledby={isModalMode ? undefined : `${formId}-sec-identificacao`}>
            {!isModalMode && (
              <div className="mb-6 border-b border-white/12 pb-4 sm:mb-7">
                <h2
                  id={`${formId}-sec-identificacao`}
                  className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl"
                >
                  Identificação
                </h2>
                <p className="mt-1 font-sans text-xs text-[var(--text-on-night-soft)] sm:text-[0.8125rem]">
                  Seus dados diretos de contato e o perfil da sua empresa.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {/* 1. Qual o seu Nome? */}
              <div
                ref={(el) => {
                  fieldRefs.current.nome = el;
                }}
                className="flex flex-col"
              >
                <label
                  htmlFor={`${formId}-nome`}
                  className={labelClass}
                >
                  <span className={numClass}>
                    1.
                  </span>
                  <span>Qual o seu Nome?</span>
                </label>

                <input
                  id={`${formId}-nome`}
                  name="nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Digite seu nome completo"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    clearFieldError("nome");
                  }}
                  className={`${inputBaseClass} h-[50px] sm:h-[52px] ${
                    errors.nome ? inputErrorClass : inputNormalClass
                  }`}
                />
                {errors.nome && (
                  <p className={errorTextClass}>
                    {errors.nome}
                  </p>
                )}
              </div>

              {/* 2. Qual é o seu WhatsApp? */}
              <div
                ref={(el) => {
                  fieldRefs.current.whatsapp = el;
                }}
                className="flex flex-col"
              >
                <label
                  htmlFor={`${formId}-whatsapp`}
                  className={labelClass}
                >
                  <span className={numClass}>
                    2.
                  </span>
                  <span>Qual é o seu WhatsApp?</span>
                </label>

                <input
                  id={`${formId}-whatsapp`}
                  name="whatsapp"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="(27) 99999-9999"
                  maxLength={15}
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(formatWhatsAppMask(e.target.value));
                    clearFieldError("whatsapp");
                  }}
                  className={`${inputBaseClass} tnum h-[50px] sm:h-[52px] ${
                    errors.whatsapp ? inputErrorClass : inputNormalClass
                  }`}
                />
                {errors.whatsapp && (
                  <p className={errorTextClass}>
                    {errors.whatsapp}
                  </p>
                )}
              </div>

              {/* 3. Qual o seu Email? */}
              <div
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
                className="flex flex-col"
              >
                <label
                  htmlFor={`${formId}-email`}
                  className={labelClass}
                >
                  <span className={numClass}>
                    3.
                  </span>
                  <span>Qual o seu Email?</span>
                </label>

                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="seuemail@empresa.com.br"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  className={`${inputBaseClass} h-[50px] sm:h-[52px] ${
                    errors.email ? inputErrorClass : inputNormalClass
                  }`}
                />
                {errors.email && (
                  <p className={errorTextClass}>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* 4. Qual é o Instagram da sua Empresa? */}
              <div
                ref={(el) => {
                  fieldRefs.current.instagram = el;
                }}
                className="flex flex-col"
              >
                <label
                  htmlFor={`${formId}-instagram`}
                  className={labelClass}
                >
                  <span className={numClass}>
                    4.
                  </span>
                  <span>Qual é o Instagram da sua Empresa?</span>
                </label>

                <input
                  id={`${formId}-instagram`}
                  name="instagram"
                  type="text"
                  placeholder="@suaempresa ou link do perfil"
                  value={instagram}
                  onChange={(e) => {
                    setInstagram(e.target.value);
                    clearFieldError("instagram");
                  }}
                  className={`${inputBaseClass} h-[50px] sm:h-[52px] ${
                    errors.instagram ? inputErrorClass : inputNormalClass
                  }`}
                />
                {errors.instagram && (
                  <p className={errorTextClass}>
                    {errors.instagram}
                  </p>
                )}
              </div>
            </div>

            {/* 5. Qual opção descreve melhor o segmento da sua empresa? */}
            <div
              ref={(el) => {
                fieldRefs.current.segmento = el;
              }}
              className="mt-7 sm:mt-8"
            >
              <div className={labelClass}>
                <span className={numClass}>
                  5.
                </span>
                <span>Qual opção descreve melhor o segmento da sua empresa?</span>
              </div>

              <div
                role="radiogroup"
                aria-label="Segmento da empresa"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {SEGMENTO_OPTIONS.map((option) => {
                  const isSelected = segmento === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        const nextValue = isSelected ? "" : option.value;
                        setSegmento(nextValue);
                        clearFieldError("segmento");
                        if (nextValue !== "Outros") {
                          clearFieldError("segmentoOutro");
                        }
                      }}
                      className={`${optionBaseClass} flex min-h-[50px] items-center px-4 py-3 text-left ${
                        isSelected ? optionSelectedClass : optionIdleClass
                      }`}
                    >
                      <span className="font-sans text-[0.875rem] font-medium leading-snug">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.segmento && (
                <p className={errorTextClass}>
                  {errors.segmento}
                </p>
              )}

              {/* Campo condicional animado caso escolha "Outros" */}
              <div
                aria-hidden={segmento !== "Outros"}
                className={`grid transition-[grid-template-rows,opacity,margin-top] duration-300 ease-[var(--ease-elevato)] ${
                  segmento === "Outros"
                    ? "mt-4 grid-rows-[1fr] opacity-100"
                    : "mt-0 grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    ref={(el) => {
                      fieldRefs.current.segmentoOutro = el;
                    }}
                    className="pt-1"
                  >
                    <label
                      htmlFor={`${formId}-segmento-outro`}
                      className={`mb-2 block font-sans text-[0.84375rem] font-medium ${
                        isModalMode
                          ? "text-brand dark:text-brand-lilac"
                          : "text-[#D9C7FF]"
                      }`}
                    >
                      Especifique o segmento da sua empresa:
                    </label>
                    <input
                      ref={outroInputRef}
                      id={`${formId}-segmento-outro`}
                      name="segmentoOutro"
                      type="text"
                      tabIndex={segmento === "Outros" ? undefined : -1}
                      placeholder="Ex.: Educação, Estética, Agronegócio, Logística..."
                      value={segmentoOutro}
                      onChange={(e) => {
                        setSegmentoOutro(e.target.value);
                        clearFieldError("segmentoOutro");
                      }}
                      className={`${inputBaseClass} h-[50px] text-[0.9375rem] sm:h-[52px] ${
                        errors.segmentoOutro ? inputErrorClass : inputNormalClass
                      }`}
                    />
                    {errors.segmentoOutro && (
                      <p className={errorTextClass}>
                        {errors.segmentoOutro}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
              SEÇÃO 2 — ESCOPO & MOMENTO DA MARCA
             ========================================================================== */}
          <section
            aria-labelledby={isModalMode ? undefined : `${formId}-sec-escopo`}
            className={isModalMode ? "mt-7 sm:mt-8" : "mt-10 sm:mt-12"}
          >
            {!isModalMode && (
              <div className="mb-6 border-b border-white/12 pb-4 sm:mb-7">
                <h2
                  id={`${formId}-sec-escopo`}
                  className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl"
                >
                  Escopo &amp; Momento da Marca
                </h2>
                <p className="mt-1 font-sans text-xs text-[var(--text-on-night-soft)] sm:text-[0.8125rem]">
                  As soluções ideais para os objetivos e o estágio atual da sua
                  empresa.
                </p>
              </div>
            )}

            {/* 6. O que você busca com a nossa agência de marketing? (Omitido no modal) */}
            {!isModalMode && (
              <div
                ref={(el) => {
                  fieldRefs.current.objetivos = el;
                }}
              >
                <div className={labelClass}>
                  <span className={numClass}>
                    6.
                  </span>
                  <span>O que você busca com a nossa agência de marketing?</span>
                </div>

                <div
                  role="group"
                  aria-label="O que você busca com a nossa agência de marketing"
                  className="grid grid-cols-1 gap-3 md:grid-cols-2"
                >
                  {OBJETIVO_OPTIONS.map((option) => {
                    const isChecked = objetivos.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleObjetivo(option.value)}
                        className={`${optionBaseClass} flex min-h-[56px] items-center justify-between gap-4 px-5 py-3.5 text-left ${
                          isChecked ? optionSelectedClass : optionIdleClass
                        } ${option.code === "I" ? "md:col-span-2" : ""}`}
                      >
                        <span className="font-sans text-[0.875rem] font-medium leading-snug">
                          {option.label}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            isChecked
                              ? "border-brand-accent bg-brand-accent text-white"
                              : "border-white/28 bg-transparent"
                          }`}
                        >
                          {isChecked && <FiCheck className="h-3 w-3 stroke-[2.8]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {errors.objetivos && (
                  <p className={errorTextClass}>
                    {errors.objetivos}
                  </p>
                )}
              </div>
            )}

            {/* Faixa de faturamento médio mensal */}
            <div
              ref={(el) => {
                fieldRefs.current.faturamento = el;
              }}
              className={isModalMode ? "" : "mt-8 sm:mt-9"}
            >
              <div className={labelClass}>
                <span className={numClass}>
                  {isModalMode ? "6." : "7."}
                </span>
                <span>
                  Qual é a faixa de faturamento médio mensal da sua empresa?
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Faixa de faturamento médio mensal"
                className="grid grid-cols-1 gap-2.5 md:grid-cols-3"
              >
                {FATURAMENTO_OPTIONS.map((option) => {
                  const isSelected = faturamento === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setFaturamento(isSelected ? "" : option.value);
                        clearFieldError("faturamento");
                      }}
                      className={`${optionBaseClass} flex min-h-[52px] items-center justify-center px-4 py-3 text-center ${
                        isSelected ? optionSelectedClass : optionIdleClass
                      }`}
                    >
                      <span className="font-sans text-[0.875rem] font-medium leading-snug">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.faturamento && (
                <p className={errorTextClass}>
                  {errors.faturamento}
                </p>
              )}
            </div>

            {/* Cargo */}
            <div
              ref={(el) => {
                fieldRefs.current.cargo = el;
              }}
              className={isModalMode ? "mt-7 sm:mt-8" : "mt-8 sm:mt-9"}
            >
              <div className={labelClass}>
                <span className={numClass}>
                  {isModalMode ? "7." : "8."}
                </span>
                <span>Qual opção descreve melhor o seu cargo?</span>
              </div>

              <div
                role="radiogroup"
                aria-label="Cargo na empresa"
                className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
              >
                {CARGO_OPTIONS.map((option, index) => {
                  const isSelected = cargo === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setCargo(isSelected ? "" : option.value);
                        clearFieldError("cargo");
                      }}
                      className={`${optionBaseClass} flex min-h-[48px] items-center justify-center px-4.5 py-2.5 text-center whitespace-nowrap sm:min-w-fit sm:flex-1 ${
                        index === 0 ? "col-span-2 sm:col-span-1" : ""
                      } ${
                        isSelected ? optionSelectedClass : optionIdleClass
                      }`}
                    >
                      <span className="font-sans text-[0.875rem] font-medium leading-tight">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.cargo && (
                <p className={errorTextClass}>
                  {errors.cargo}
                </p>
              )}
            </div>
          </section>

          {/* ==================== RODAPÉ DO FORMULÁRIO ==================== */}
          <div
            className={
              isModalMode
                ? "mt-8 flex flex-col items-center border-t border-border-subtle pt-6"
                : "mt-10 flex flex-col items-center gap-5 border-t border-white/12 pt-7 text-center"
            }
          >
            {!isModalMode && (
              <p className="whitespace-nowrap font-sans text-[clamp(0.56rem,2.3vw,0.75rem)] leading-none text-white/45">
                Seus dados estão seguros e serão usados apenas para atendimento da
                Elevato Estratégia.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-9 py-3.5 font-sans text-[0.9375rem] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_12px_28px_-8px_rgba(108,43,255,0.5)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_16px_34px_-8px_rgba(138,63,252,0.65)] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-95"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  <span>Enviando solicitação...</span>
                </>
              ) : (
                <>
                  <span>Enviar solicitação</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      )}

      {/* ==================== MODAL DE CONFIRMAÇÃO (ROTA /contato VIA PORTAL) ==================== */}
      {!isModalMode &&
        isSuccessModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${formId}-modal-title`}
            aria-describedby={`${formId}-modal-desc`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div
              aria-hidden="true"
              onClick={() => setIsSuccessModalOpen(false)}
              className="modal-backdrop-in fixed inset-0 bg-[#06040D]/82 backdrop-blur-xl"
            />

            <div className="modal-card-in relative z-10 w-full max-w-[520px] overflow-hidden rounded-[28px] border border-white/18 bg-[linear-gradient(145deg,rgba(32,16,64,0.95)_0%,rgba(14,10,26,0.97)_65%,rgba(108,43,255,0.24)_100%)] p-7 text-center text-[#F7F7F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_32px_90px_-16px_rgba(0,0,0,0.9),0_0_48px_-12px_rgba(138,63,252,0.45)] backdrop-blur-2xl sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent to-transparent"
              />

              <button
                type="button"
                onClick={() => setIsSuccessModalOpen(false)}
                aria-label="Fechar modal de confirmação"
                className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/75 transition-colors hover:border-white/25 hover:bg-white/12 hover:text-white"
              >
                <FiX className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-accent/45 bg-brand/25 text-[#E5D4FF] shadow-[0_0_32px_-4px_rgba(138,63,252,0.65)]">
                <FiCheckCircle className="h-8 w-8" />
              </div>

              <h3
                id={`${formId}-modal-title`}
                className="mt-6 font-display text-[1.625rem] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[1.875rem]"
              >
                Sua solicitação foi enviada!
              </h3>

              <p
                id={`${formId}-modal-desc`}
                className="mt-3.5 font-sans text-[0.9375rem] leading-[1.65] text-[var(--text-on-night-soft)] sm:text-[1rem]"
              >
                Nas próximas horas, nossa equipe entrará em contato por ligação
                ou WhatsApp para dar continuidade ao seu atendimento. Fique
                atento ao celular. Muito obrigado pelo contato!
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/"
                  onClick={() => setIsSuccessModalOpen(false)}
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-sans text-[0.875rem] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(108,43,255,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover sm:w-auto"
                >
                  <FiHome className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>Voltar para a página inicial</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsSuccessModalOpen(false)}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full border border-white/16 bg-white/[0.06] px-6 py-3 font-sans text-[0.875rem] font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/12 hover:text-white sm:w-auto"
                >
                  Fechar
                </button>
              </div>

              <span className="mt-7 block font-sans text-[0.8125rem] font-semibold tracking-[-0.01em] text-white/45 sm:text-[0.875rem]">
                elevato®
              </span>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
