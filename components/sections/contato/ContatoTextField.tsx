"use client";

import type { HTMLInputTypeAttribute } from "react";
import type { ContatoFormStyles } from "./form-utils";

interface ContatoTextFieldProps {
  id: string;
  name: string;
  numberLabel: string;
  label: string;
  type?: HTMLInputTypeAttribute;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  placeholder: string;
  maxLength?: number;
  value: string;
  error?: string;
  extraInputClassName?: string;
  styles: ContatoFormStyles;
  containerRef?: (el: HTMLDivElement | null) => void;
  onChange: (value: string) => void;
}

export function ContatoTextField({
  id,
  name,
  numberLabel,
  label,
  type = "text",
  inputMode,
  autoComplete,
  placeholder,
  maxLength,
  value,
  error,
  extraInputClassName = "",
  styles,
  containerRef,
  onChange,
}: ContatoTextFieldProps) {
  return (
    <div ref={containerRef} className="flex flex-col">
      <label htmlFor={id} className={styles.labelClass}>
        <span className={styles.numClass}>{numberLabel}</span>
        <span>{label}</span>
      </label>

      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${styles.inputBaseClass} ${extraInputClassName} ${styles.inputHeightClass} ${
          error ? styles.inputErrorClass : styles.inputNormalClass
        }`}
      />
      {error && <p className={styles.errorTextClass}>{error}</p>}
    </div>
  );
}
