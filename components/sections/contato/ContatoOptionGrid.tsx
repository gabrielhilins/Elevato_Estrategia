"use client";

import type { ContatoFormStyles } from "./form-utils";

export interface OptionItem {
  readonly value: string;
  readonly label: string;
}

interface ContatoOptionGridProps {
  numberLabel: string;
  question: string;
  ariaLabel: string;
  options: readonly OptionItem[];
  value: string;
  error?: string;
  isModalMode: boolean;
  gridClassName: string;
  optionTextSizeClass?: string;
  optionSizeClass: string;
  styles: ContatoFormStyles;
  containerRef?: (el: HTMLDivElement | null) => void;
  wrapperClassName?: string;
  onSelect: (nextValue: string) => void;
}

export function ContatoOptionGrid({
  numberLabel,
  question,
  ariaLabel,
  options,
  value,
  error,
  gridClassName,
  optionTextSizeClass = "text-[0.875rem]",
  optionSizeClass,
  styles,
  containerRef,
  wrapperClassName = "",
  onSelect,
}: ContatoOptionGridProps) {
  return (
    <div ref={containerRef} className={wrapperClassName}>
      <div className={styles.labelClass}>
        <span className={styles.numClass}>{numberLabel}</span>
        <span>{question}</span>
      </div>

      <div role="radiogroup" aria-label={ariaLabel} className={gridClassName}>
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(isSelected ? "" : option.value)}
              className={`${styles.optionBaseClass} flex items-center justify-center text-center ${optionSizeClass} ${
                isSelected ? styles.optionSelectedClass : styles.optionIdleClass
              }`}
            >
              <span
                className={`font-sans font-medium leading-snug ${optionTextSizeClass}`}
              >
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      {error && <p className={styles.errorTextClass}>{error}</p>}
    </div>
  );
}
