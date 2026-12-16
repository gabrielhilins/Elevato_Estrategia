"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getLeadAttribution } from "@/components/analytics/attribution";
import { isValidEmail, isValidWhatsApp } from "./form-utils";

const DRAFT_STORAGE_KEY = "elevato:contato-draft:v1";
const DRAFT_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 dias
const IDLE_CAPTURE_MS = 180_000; // 180 segundos de inatividade
const DRAFT_ENDPOINT = "/api/contato/rascunho";

export interface ContatoDraftFields {
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  faturamento: string;
  segmento: string;
  segmentoOutro: string;
}

interface StoredContatoDraft extends ContatoDraftFields {
  draftId: string;
  updatedAt: number;
  lastSentSignature?: string;
}

interface UseContatoDraftOptions {
  values: ContatoDraftFields;
  servicoInteresse?: string;
  honeypot?: string;
  isSubmitting: boolean;
  onRestore: (restored: ContatoDraftFields) => void;
}

function createDraftId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `draft_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function hasAnyFieldValue(fields: ContatoDraftFields): boolean {
  return Boolean(
    fields.nome.trim() ||
      fields.whatsapp.trim() ||
      fields.email.trim() ||
      fields.empresa.trim() ||
      fields.faturamento ||
      fields.segmento ||
      fields.segmentoOutro.trim(),
  );
}

function readStoredDraft(): StoredContatoDraft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredContatoDraft>;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      typeof parsed.draftId !== "string" ||
      typeof parsed.updatedAt !== "number"
    ) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      return null;
    }

    if (Date.now() - parsed.updatedAt > DRAFT_TTL_MS) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      return null;
    }

    return {
      draftId: parsed.draftId,
      updatedAt: parsed.updatedAt,
      nome: typeof parsed.nome === "string" ? parsed.nome : "",
      whatsapp: typeof parsed.whatsapp === "string" ? parsed.whatsapp : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      empresa: typeof parsed.empresa === "string" ? parsed.empresa : "",
      faturamento:
        typeof parsed.faturamento === "string" ? parsed.faturamento : "",
      segmento: typeof parsed.segmento === "string" ? parsed.segmento : "",
      segmentoOutro:
        typeof parsed.segmentoOutro === "string" ? parsed.segmentoOutro : "",
      lastSentSignature:
        typeof parsed.lastSentSignature === "string"
          ? parsed.lastSentSignature
          : undefined,
    };
  } catch {
    return null;
  }
}

export function useContatoDraft({
  values,
  servicoInteresse,
  honeypot = "",
  isSubmitting,
  onRestore,
}: UseContatoDraftOptions) {
  const [hasRestoredDraft, setHasRestoredDraft] = useState(false);

  const draftIdRef = useRef<string>("");
  const isHydratedRef = useRef(false);
  const isSubmittedRef = useRef(false);
  const isSubmittingRef = useRef(isSubmitting);
  const lastSentSignatureRef = useRef<string>("");
  const latestValuesRef = useRef(values);
  const latestServicoRef = useRef(servicoInteresse);
  const latestHoneypotRef = useRef(honeypot);
  const onRestoreRef = useRef(onRestore);

  useEffect(() => {
    isSubmittingRef.current = isSubmitting;
  }, [isSubmitting]);

  useEffect(() => {
    latestValuesRef.current = values;
    latestServicoRef.current = servicoInteresse;
    latestHoneypotRef.current = honeypot;
  }, [values, servicoInteresse, honeypot]);

  useEffect(() => {
    onRestoreRef.current = onRestore;
  }, [onRestore]);

  const sendPartialLead = useCallback((useBeacon: boolean) => {
    if (isSubmittedRef.current || isSubmittingRef.current) return;

    const current = latestValuesRef.current;
    if (!isValidWhatsApp(current.whatsapp) && !isValidEmail(current.email)) {
      return;
    }

    if (!draftIdRef.current) {
      draftIdRef.current = createDraftId();
    }

    const formPayload = {
      draft_id: draftIdRef.current,
      nome: current.nome.trim(),
      whatsapp: current.whatsapp.trim(),
      email: current.email.trim(),
      empresa: current.empresa.trim(),
      faturamento: current.faturamento,
      segmento: current.segmento,
      segmentoOutro:
        current.segmento === "Outro" ? current.segmentoOutro.trim() : "",
      servicoInteresse: latestServicoRef.current,
    };

    const signature = JSON.stringify(formPayload);
    if (signature === lastSentSignatureRef.current) return;
    lastSentSignatureRef.current = signature;

    try {
      const record: StoredContatoDraft = {
        draftId: draftIdRef.current,
        updatedAt: Date.now(),
        ...current,
        lastSentSignature: signature,
      };
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignora erro de quota/privacidade do navegador
    }

    const requestBody = JSON.stringify({
      ...formPayload,
      atribuicao: getLeadAttribution(),
      website: latestHoneypotRef.current,
    });

    if (useBeacon && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([requestBody], { type: "application/json" });
      if (navigator.sendBeacon(DRAFT_ENDPOINT, blob)) {
        return;
      }
    }

    void fetch(DRAFT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: requestBody,
      keepalive: true,
    }).catch(() => {});
  }, []);

  // Hidrata rascunho salvo no navegador ao montar
  useEffect(() => {
    const stored = readStoredDraft();
    if (stored) {
      draftIdRef.current = stored.draftId;
      lastSentSignatureRef.current = stored.lastSentSignature ?? "";
      const restoredFields: ContatoDraftFields = {
        nome: stored.nome,
        whatsapp: stored.whatsapp,
        email: stored.email,
        empresa: stored.empresa,
        faturamento: stored.faturamento,
        segmento: stored.segmento,
        segmentoOutro: stored.segmentoOutro,
      };
      if (hasAnyFieldValue(restoredFields)) {
        const raf = window.requestAnimationFrame(() => {
          onRestoreRef.current(restoredFields);
          setHasRestoredDraft(true);
          isHydratedRef.current = true;
        });
        return () => window.cancelAnimationFrame(raf);
      }
    } else if (!draftIdRef.current) {
      draftIdRef.current = createDraftId();
    }
    isHydratedRef.current = true;
  }, []);

  // Salva no localStorage e agenda captura parcial por inatividade
  useEffect(() => {
    if (!isHydratedRef.current) return;

    if (hasAnyFieldValue(values)) {
      isSubmittedRef.current = false;
      try {
        const record: StoredContatoDraft = {
          draftId: draftIdRef.current,
          updatedAt: Date.now(),
          ...values,
          lastSentSignature: lastSentSignatureRef.current || undefined,
        };
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignora erro de acesso ao storage
      }
    } else {
      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignora erro de acesso ao storage
      }
    }

    const timer = window.setTimeout(() => {
      sendPartialLead(false);
    }, IDLE_CAPTURE_MS);

    return () => window.clearTimeout(timer);
  }, [values, sendPartialLead]);

  // Envia beacon ao sair/fechar/navegar sem concluir o envio
  useEffect(() => {
    const handlePageHide = () => {
      sendPartialLead(true);
    };

    window.addEventListener("pagehide", handlePageHide);

    return () => {
      window.removeEventListener("pagehide", handlePageHide);
      sendPartialLead(true);
    };
  }, [sendPartialLead]);

  const clearDraft = useCallback((markSubmitted = false) => {
    if (markSubmitted) {
      isSubmittedRef.current = true;
    }
    setHasRestoredDraft(false);
    lastSentSignatureRef.current = "";
    draftIdRef.current = createDraftId();
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignora erro de acesso ao storage
    }
  }, []);

  const getDraftId = useCallback(() => {
    if (!draftIdRef.current) {
      draftIdRef.current = createDraftId();
    }
    return draftIdRef.current;
  }, []);

  return {
    getDraftId,
    hasRestoredDraft,
    clearDraft,
  };
}
