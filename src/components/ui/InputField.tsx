"use client";

import React, { forwardRef } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";
import type { FieldPath, FieldValues } from "react-hook-form";

type InputFieldElement = HTMLInputElement | HTMLTextAreaElement;

interface InputFieldProps<TFieldValues extends FieldValues = FieldValues>
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "size"> {
  as?: "input" | "textarea";
  label: string;
  name: FieldPath<TFieldValues>;
  placeholder?: string;
  hint?: string;
  error?: string;
  rows?: number;
}

export const InputField = forwardRef<InputFieldElement, InputFieldProps>(
  ({ label, name, placeholder, hint, error, disabled, as = "input", rows = 3, className, ...props }, ref) => {
    const { register } = useFormContext();
    const isTextarea = as === "textarea";
    const base = `rounded-xl border border-hairline bg-card px-4 py-2.5 text-sm text-charcoal placeholder-stone/60 transition-colors focus:outline-none focus:ring-1 focus:ring-gold disabled:bg-charcoal/5 disabled:cursor-not-allowed ${error ? "border-stone/50" : ""
      } ${className ?? ""}`;

    return (
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-charcoal leading-none" htmlFor={String(name)}>
          {label}
        </label>
        {isTextarea ? (
          <textarea
            id={String(name)}
            rows={rows}
            {...register(name)}
            className={base}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={error ? "true" : "false"}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            ref={(el) => {
              register(name).ref(el);
              if (typeof ref === "function") ref(el);
              else if (ref) (ref as React.MutableRefObject<InputFieldElement | null>).current = el;
            }}
          />
        ) : (
          <input
            id={String(name)}
            {...register(name)}
            className={base}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={error ? "true" : "false"}
            {...props}
            ref={(el) => {
              register(name).ref(el);
              if (typeof ref === "function") ref(el);
              else if (ref) (ref as React.MutableRefObject<InputFieldElement | null>).current = el;
            }}
          />
        )}
        {hint && <p className="text-xs text-stone leading-none">{hint}</p>}
        {error && <p className="text-xs text-stone leading-none">{error}</p>}
      </div>
    );
  }
);

InputField.displayName = "InputField";