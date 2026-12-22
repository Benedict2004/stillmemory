"use client";

interface AspectRatioOption {
  id: string;
  label: string;
  hint: string;
}

interface AspectRatioToggleProps {
  value: string;
  onChange: (id: string) => void;
}

const OPTIONS: AspectRatioOption[] = [
  {
    id: "16:9",
    label: "16:9 Widescreen",
    hint: "TV / Venue Projector",
  },
  {
    id: "9:16",
    label: "9:16 Vertical",
    hint: "WhatsApp / Mobile",
  },
];

export function AspectRatioToggle({ value, onChange }: AspectRatioToggleProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-hairline bg-card">
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          onClick={() => onChange(option.id)}
          className={`flex flex-col items-center gap-0.5 px-3 py-2.5 text-left transition-colors ${
            value === option.id
              ? "bg-charcoal text-alabaster"
              : "text-charcoal hover:bg-charcoal/5"
          }`}
        >
          <span className="text-xs font-medium leading-none">{option.label}</span>
          <span className="text-[10px] text-stone/70 leading-none">{option.hint}</span>
        </button>
      ))}
    </div>
  );
}
