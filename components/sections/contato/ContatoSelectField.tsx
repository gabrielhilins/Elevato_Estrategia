"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import type { FormOptionItem } from "@/data/form";
import type { ContatoFormStyles } from "./form-utils";

interface ContatoSelectFieldProps {
  id: string;
  numberLabel: string;
  question: string;
  placeholder: string;
  options: ReadonlyArray<FormOptionItem>;
  value: string;
  error?: string;
  isModalMode: boolean;
  styles: ContatoFormStyles;
  containerRef?: (el: HTMLDivElement | null) => void;
  onSelect: (nextValue: string) => void;
}

interface MenuPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  openUpward: boolean;
}

export function ContatoSelectField({
  id,
  numberLabel,
  question,
  placeholder,
  options,
  value,
  error,
  isModalMode,
  styles,
  containerRef,
  onSelect,
}: ContatoSelectFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxRef = useRef<HTMLUListElement | null>(null);
  const listboxId = useId();

  const updateMenuPosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const gap = 8;
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const openUpward = spaceBelow < 190 && spaceAbove > spaceBelow;
    const availableSpace = openUpward ? spaceAbove : spaceBelow;
    const maxHeight = Math.max(140, Math.min(240, availableSpace));

    setMenuPosition({
      top: openUpward ? rect.top - gap : rect.bottom + gap,
      left: rect.left,
      width: rect.width,
      maxHeight,
      openUpward,
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    updateMenuPosition();
  }, [isOpen, updateMenuPosition]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      const clickedInsideRoot = rootRef.current?.contains(target);
      const clickedInsideListbox = listboxRef.current?.contains(target);
      if (!clickedInsideRoot && !clickedInsideListbox) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setIsOpen(false);
      }
    };

    const handleReposition = (event: Event) => {
      // Não fecha ao rolar dentro da própria lista de opções
      if (
        event.type === "scroll" &&
        listboxRef.current &&
        event.target instanceof Node &&
        listboxRef.current.contains(event.target)
      ) {
        return;
      }
      updateMenuPosition();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [isOpen, updateMenuPosition]);

  const selectedOption = options.find((opt) => opt.value === value);

  const listboxPortal =
    isOpen &&
    menuPosition &&
    typeof document !== "undefined" &&
    createPortal(
      <ul
        ref={listboxRef}
        id={listboxId}
        role="listbox"
        aria-label={question}
        data-lenis-prevent
        style={{
          position: "fixed",
          top: menuPosition.top,
          left: menuPosition.left,
          width: menuPosition.width,
          maxHeight: menuPosition.maxHeight,
          transform: menuPosition.openUpward ? "translateY(-100%)" : undefined,
        }}
        className={`z-[120] overflow-y-auto overscroll-contain rounded-xl border p-1.5 shadow-2xl ${
          isModalMode
            ? "border-border-subtle bg-surface-elevated shadow-[0_18px_42px_-12px_rgba(8,8,10,0.28)] dark:border-white/16 dark:shadow-[0_22px_52px_-12px_rgba(0,0,0,0.88)]"
            : "border-white/18 bg-[#160A2B]/96 backdrop-blur-xl shadow-[0_24px_56px_-12px_rgba(0,0,0,0.88)]"
        }`}
      >
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <li key={option.value} role="none">
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelect(isSelected ? "" : option.value);
                  setIsOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3.5 py-2.5 text-left font-sans text-[0.875rem] transition-colors duration-150 ${
                  isSelected
                    ? isModalMode
                      ? "bg-brand-soft font-semibold text-brand dark:bg-brand/22 dark:text-white"
                      : "bg-brand/25 font-semibold text-white"
                    : isModalMode
                      ? "text-primary/85 hover:bg-canvas hover:text-primary dark:hover:bg-white/[0.06]"
                      : "text-[#F7F7F5]/80 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <span className="leading-snug">{option.label}</span>
                {isSelected && (
                  <FiCheck
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${
                      isModalMode
                        ? "text-brand dark:text-brand-lilac"
                        : "text-[#D9C7FF]"
                    }`}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>,
      document.body,
    );

  return (
    <div
      ref={(el) => {
        rootRef.current = el;
        containerRef?.(el);
      }}
      className="relative flex flex-col"
    >
      <label htmlFor={id} className={styles.labelClass}>
        <span className={styles.numClass}>{numberLabel}</span>
        <span>{question}</span>
      </label>

      <div className="relative">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`${styles.inputBaseClass} ${styles.inputHeightClass} flex cursor-pointer items-center justify-between gap-3 text-left ${
            error
              ? styles.inputErrorClass
              : isOpen
                ? isModalMode
                  ? "border-brand bg-surface dark:border-brand-accent dark:bg-surface-alt"
                  : "border-[#A855FF] bg-white/[0.03]"
                : styles.inputNormalClass
          }`}
        >
          <span
            className={`truncate ${
              selectedOption
                ? isModalMode
                  ? "font-medium text-primary"
                  : "font-medium text-white"
                : isModalMode
                  ? "text-muted"
                  : "text-white/35"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          <FiChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 transition-transform duration-200 ease-[var(--ease-elevato)] ${
              isOpen ? "rotate-180" : "rotate-0"
            } ${
              isModalMode
                ? "text-secondary"
                : isOpen
                  ? "text-[#D9C7FF]"
                  : "text-white/55"
            }`}
          />
        </button>
      </div>

      {listboxPortal}
      {error && <p className={styles.errorTextClass}>{error}</p>}
    </div>
  );
}
