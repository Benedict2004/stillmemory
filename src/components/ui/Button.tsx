"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  disabled?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", disabled, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 rounded-xl border border-transparent px-5 py-2.5 font-medium text-sm transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none";
    const variants: Record<string, string> = {
      primary:
        "bg-charcoal text-alabaster hover:bg-stone active:bg-stone",
      ghost:
        "bg-transparent border-hairline text-charcoal hover:bg-charcoal/5",
    };
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${className ?? ""}`}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
