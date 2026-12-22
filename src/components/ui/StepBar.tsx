"use client";

import * as React from "react";

interface Step {
  id: string;
  label: string;
}

interface StepBarProps {
  steps: Step[];
  activeIndex: number;
}

export function StepBar({ steps, activeIndex }: StepBarProps) {
  return (
    <div className="flex items-center gap-1">
      {steps.map((step, i) => (
        <React.Fragment key={step.id}>
          <div className="flex items-center gap-1.5">
            <span className={`text-[11px] font-medium leading-none ${
              i <= activeIndex ? "text-charcoal" : "text-stone"
            }`}>
              {i + 1}. {step.label}
            </span>
            {i < steps.length - 1 && (
              <span className="w-3 h-px bg-hairline" aria-hidden="true" />
            )}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
