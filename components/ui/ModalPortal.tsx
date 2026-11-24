"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useModalScrollLock } from "@/components/scroll/useModalScrollLock";

interface ModalPortalProps {
  isOpen?: boolean;
  onClose: () => void;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  zIndexClass?: string;
  backdropClassName?: string;
  containerClassName?: string;
  onKeyDownExtra?: (event: KeyboardEvent) => void;
  children: ReactNode;
}

/**
 * Wrapper reutilizável para modais e lightboxes via Portal no `document.body`,
 * garantindo trava de scroll (Lenis + body), fechamento por ESC e clique no backdrop.
 */
export function ModalPortal({
  isOpen = true,
  onClose,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  zIndexClass = "z-[90]",
  backdropClassName = "modal-backdrop-in fixed inset-0 bg-black/82 backdrop-blur-xl",
  containerClassName = "fixed inset-0 flex items-center justify-center p-4 sm:p-6",
  onKeyDownExtra,
  children,
}: ModalPortalProps) {
  useModalScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      onKeyDownExtra?.(event);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onKeyDownExtra]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      data-lenis-prevent
      onClick={onClose}
      className={`${containerClassName} ${zIndexClass}`}
    >
      <div aria-hidden="true" className={backdropClassName} />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex w-full items-center justify-center"
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
