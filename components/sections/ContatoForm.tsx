"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FiArrowUpRight } from "react-icons/fi";
import {
  createMetaEventId,
  trackMetaLead,
} from "@/components/analytics/meta-pixel";
import { getLeadAttribution } from "@/components/analytics/attribution";
import { FATURAMENTO_OPTIONS, SEGMENTO_OPTIONS } from "@/data/form";
import type { ServiceItem } from "@/data/servicos";
import { ContatoSelectField } from "./contato/ContatoSelectField";
import {
  ContatoSuccessInline,
  ContatoSuccessModal,
} from "./contato/ContatoSuccessView";
import { ContatoTextField } from "./contato/ContatoTextField";
import { FormToast } from "./contato/FormToast";
import {
  formatWhatsAppMask,
  getContatoFormStyles,
  validateContatoForm,
  type FieldKey,
  type ToastState,
} from "./contato/form-utils";
import {
  useContatoDraft,
  type ContatoDraftFields,
} from "./contato/useContatoDraft";

export interface ContatoFormProps {
  selectedService?: ServiceItem;
  onCloseModal?: () => void;
}

export function ContatoForm({ selectedService }: ContatoFormProps = {}) {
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
  const [empresa, setEmpresa] = useState("");
  const [faturamento, setFaturamento] = useState("");
  const [segmento, setSegmento] = useState("");
  const [segmentoOutro, setSegmentoOutro] = useState("");
  // Campo invisível para pessoas: robôs costumam preenchê-lo e o servidor descarta.
  const [honeypot, setHoneypot] = useState("");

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
    const timer = window.setTimeout(() => setToast(null), 5200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (segmento !== "Outro") return;
    const raf = window.requestAnimationFrame(() => {
      outroInputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [segmento]);

  const clearFieldError = useCallback((key: FieldKey) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const scrollToField = useCallback((key: FieldKey) => {
    const target = fieldRefs.current[key];
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "center" });

    if (target instanceof HTMLInputElement) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 280);
    } else {
      const innerControl = target.querySelector<HTMLElement>("input, button");
      if (innerControl) {
        window.setTimeout(
          () => innerControl.focus({ preventScroll: true }),
          280,
        );
      }
    }
  }, []);

  const resetForm = useCallback(() => {
    setNome("");
    setWhatsapp("");
    setEmail("");
    setEmpresa("");
    setFaturamento("");
    setSegmento("");
    setSegmentoOutro("");
    setErrors({});
  }, []);

  const draftValues = useMemo<ContatoDraftFields>(
    () => ({
      nome,
      whatsapp,
      email,
      empresa,
      faturamento,
      segmento,
      segmentoOutro,
    }),
    [nome, whatsapp, email, empresa, faturamento, segmento, segmentoOutro],
  );

  const handleRestoreDraft = useCallback((restored: ContatoDraftFields) => {
    setNome(restored.nome);
    setWhatsapp(restored.whatsapp);
    setEmail(restored.email);
    setEmpresa(restored.empresa);
    setFaturamento(restored.faturamento);
    setSegmento(restored.segmento);
    setSegmentoOutro(restored.segmentoOutro);
  }, []);

  const { getDraftId, hasRestoredDraft, clearDraft } = useContatoDraft({
    values: draftValues,
    servicoInteresse: selectedService?.name,
    honeypot,
    isSubmitting,
    onRestore: handleRestoreDraft,
  });

  const handleDiscardDraft = useCallback(() => {
    resetForm();
    clearDraft(false);
  }, [resetForm, clearDraft]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const { errors: newErrors, firstErrorKey } =
      validateContatoForm(draftValues);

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

    const eventId = createMetaEventId();

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          empresa: empresa.trim(),
          faturamento,
          segmento,
          segmentoOutro:
            segmento === "Outro" ? segmentoOutro.trim() : undefined,
          servicoInteresse: selectedService?.name,
          event_id: eventId,
          draft_id: getDraftId(),
          atribuicao: getLeadAttribution(),
          website: honeypot,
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

      trackMetaLead({
        eventId,
        nome,
        email,
        whatsapp,
        faturamento,
        segmento:
          segmento === "Outro" && segmentoOutro.trim()
            ? segmentoOutro.trim()
            : segmento,
      });

      setToast(null);
      setIsSuccessModalOpen(true);
      clearDraft(true);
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

  const styles = getContatoFormStyles(isModalMode);

  return (
    <>
      <FormToast
        toast={toast}
        isModalMode={isModalMode}
        onDismiss={() => setToast(null)}
      />

      {isModalMode && isSuccessModalOpen ? (
        <ContatoSuccessInline serviceName={selectedService?.name} />
      ) : (
        <div
          className={
            isModalMode ? "relative w-full" : "relative mx-auto w-full max-w-[940px]"
          }
        >
          <form
            id={formId}
            noValidate
            onSubmit={handleSubmit}
            className={
              isModalMode
                ? "relative"
                : "relative overflow-visible rounded-[24px] border border-white/15 bg-transparent p-6 sm:rounded-[28px] sm:p-10 lg:p-12"
            }
          >
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Site
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </label>
            </div>
            {!isModalMode && (
              <>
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
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent"
                />
              </>
            )}

            {hasRestoredDraft && (
              <div
                className={`mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                  isModalMode
                    ? "border-brand/25 bg-brand-soft/60 text-primary dark:border-brand-accent/30 dark:bg-brand/15"
                    : "border-white/15 bg-white/[0.04] text-[#E6DCFF]"
                }`}
              >
                <span>
                  Continuando de onde você parou — seu rascunho foi restaurado.
                </span>
                <button
                  type="button"
                  onClick={handleDiscardDraft}
                  className={`cursor-pointer font-semibold underline underline-offset-2 transition-opacity hover:opacity-80 ${
                    isModalMode
                      ? "text-brand dark:text-brand-lilac"
                      : "text-white"
                  }`}
                >
                  Limpar rascunho
                </button>
              </div>
            )}

            {/* SEÇÃO 1 — IDENTIFICAÇÃO (Perguntas 1 a 4) */}
            <section
              aria-labelledby={
                isModalMode ? undefined : `${formId}-sec-identificacao`
              }
            >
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

              <div
                className={
                  isModalMode
                    ? "grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-4"
                    : "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
                }
              >
                <ContatoTextField
                  id={`${formId}-nome`}
                  name="nome"
                  numberLabel="1."
                  label="Qual é o seu nome?"
                  autoComplete="name"
                  placeholder="Digite seu nome completo"
                  value={nome}
                  error={errors.nome}
                  styles={styles}
                  containerRef={(el) => {
                    fieldRefs.current.nome = el;
                  }}
                  onChange={(value) => {
                    setNome(value);
                    clearFieldError("nome");
                  }}
                />

                <ContatoTextField
                  id={`${formId}-whatsapp`}
                  name="whatsapp"
                  numberLabel="2."
                  label="Qual é o seu WhatsApp?"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="(27) 99999-9999"
                  maxLength={15}
                  value={whatsapp}
                  error={errors.whatsapp}
                  extraInputClassName="tnum"
                  styles={styles}
                  containerRef={(el) => {
                    fieldRefs.current.whatsapp = el;
                  }}
                  onChange={(value) => {
                    setWhatsapp(formatWhatsAppMask(value));
                    clearFieldError("whatsapp");
                  }}
                />

                <ContatoTextField
                  id={`${formId}-email`}
                  name="email"
                  numberLabel="3."
                  label="Qual é o seu melhor e-mail?"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="seuemail@empresa.com.br"
                  value={email}
                  error={errors.email}
                  styles={styles}
                  containerRef={(el) => {
                    fieldRefs.current.email = el;
                  }}
                  onChange={(value) => {
                    setEmail(value);
                    clearFieldError("email");
                  }}
                />

                <ContatoTextField
                  id={`${formId}-empresa`}
                  name="empresa"
                  numberLabel="4."
                  label="Qual é o nome da sua empresa?"
                  autoComplete="organization"
                  placeholder="Digite o nome da sua empresa"
                  value={empresa}
                  error={errors.empresa}
                  styles={styles}
                  containerRef={(el) => {
                    fieldRefs.current.empresa = el;
                  }}
                  onChange={(value) => {
                    setEmpresa(value);
                    clearFieldError("empresa");
                  }}
                />
              </div>
            </section>

            {/* SEÇÃO 2 — QUALIFICAÇÃO (Perguntas 5 e 6) */}
            <section
              aria-labelledby={isModalMode ? undefined : `${formId}-sec-escopo`}
              className={isModalMode ? "mt-5" : "mt-10 sm:mt-12"}
            >
              {!isModalMode && (
                <div className="mb-6 border-b border-white/12 pb-4 sm:mb-7">
                  <h2
                    id={`${formId}-sec-escopo`}
                    className="font-display text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl"
                  >
                    Qualificação da Empresa
                  </h2>
                  <p className="mt-1 font-sans text-xs text-[var(--text-on-night-soft)] sm:text-[0.8125rem]">
                    Informações sobre o faturamento e segmento para direcionar o
                    atendimento.
                  </p>
                </div>
              )}

              <div
                className={
                  isModalMode
                    ? "grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-4"
                    : "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
                }
              >
                <ContatoSelectField
                  id={`${formId}-faturamento`}
                  numberLabel="5."
                  question="Qual sua média de faturamento mensal?"
                  placeholder="Selecione a faixa de faturamento"
                  options={FATURAMENTO_OPTIONS}
                  value={faturamento}
                  error={errors.faturamento}
                  isModalMode={isModalMode}
                  styles={styles}
                  containerRef={(el) => {
                    fieldRefs.current.faturamento = el;
                  }}
                  onSelect={(nextValue) => {
                    setFaturamento(nextValue);
                    clearFieldError("faturamento");
                  }}
                />

                <ContatoSelectField
                  id={`${formId}-segmento`}
                  numberLabel="6."
                  question="Qual o seu segmento de atuação?"
                  placeholder="Selecione o segmento"
                  options={SEGMENTO_OPTIONS}
                  value={segmento}
                  error={errors.segmento}
                  isModalMode={isModalMode}
                  styles={styles}
                  containerRef={(el) => {
                    fieldRefs.current.segmento = el;
                  }}
                  onSelect={(nextValue) => {
                    setSegmento(nextValue);
                    clearFieldError("segmento");
                    if (nextValue !== "Outro") {
                      clearFieldError("segmentoOutro");
                    }
                  }}
                />
              </div>

              {/* Campo condicional animado caso escolha "Outro" */}
              <div
                aria-hidden={segmento !== "Outro"}
                className={`grid transition-[grid-template-rows,opacity,margin-top] duration-300 ease-[var(--ease-elevato)] ${
                  segmento === "Outro"
                    ? "mt-3.5 grid-rows-[1fr] opacity-100"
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
                      className={`mb-1.5 block font-sans text-[0.84375rem] font-medium ${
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
                      tabIndex={segmento === "Outro" ? undefined : -1}
                      placeholder="Ex.: Agronegócio, Logística, Arquitetura..."
                      value={segmentoOutro}
                      onChange={(e) => {
                        setSegmentoOutro(e.target.value);
                        clearFieldError("segmentoOutro");
                      }}
                      className={`${styles.inputBaseClass} ${styles.inputHeightClass} ${
                        errors.segmentoOutro
                          ? styles.inputErrorClass
                          : styles.inputNormalClass
                      }`}
                    />
                    {errors.segmentoOutro && (
                      <p className={styles.errorTextClass}>
                        {errors.segmentoOutro}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* RODAPÉ DO FORMULÁRIO */}
            <div
              className={
                isModalMode
                  ? "mt-5 flex flex-col items-center border-t border-border-subtle pt-4"
                  : "mt-10 flex flex-col items-center gap-5 border-t border-white/12 pt-7 text-center"
              }
            >
              {/* Aviso de privacidade: aparece na página /contato e também no pop-up */}
              <p
                className={
                  isModalMode
                    ? "mb-3 max-w-[62ch] text-center font-sans text-[0.6875rem] leading-relaxed text-secondary"
                    : "max-w-[62ch] font-sans text-[clamp(0.68rem,2.3vw,0.75rem)] leading-relaxed text-white/50"
                }
              >
                O que você digitar fica salvo no navegador e, ao informar um
                WhatsApp ou e-mail, pode ser registrado para continuidade do
                atendimento da Elevato Estratégia, conforme a nossa{" "}
                <a
                  href="/politica-de-privacidade"
                  target={isModalMode ? "_blank" : undefined}
                  rel={isModalMode ? "noopener noreferrer" : undefined}
                  className={
                    isModalMode
                      ? "underline underline-offset-2 hover:text-primary"
                      : "underline underline-offset-2 hover:text-white/80"
                  }
                >
                  Política de Privacidade
                </a>
                .
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand font-sans font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_12px_28px_-8px_rgba(108,43,255,0.5)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_16px_34px_-8px_rgba(138,63,252,0.65)] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto ${
                  isModalMode
                    ? "min-h-[42px] px-7 py-2.5 text-[0.875rem]"
                    : "min-h-[50px] px-9 py-3.5 text-[0.9375rem]"
                }`}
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

      {!isModalMode && (
        <ContatoSuccessModal
          formId={formId}
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
        />
      )}
    </>
  );
}
