"use client";

import { useEffect, useState } from "react";
import { Play, Pause } from "lucide-react";
import { playAudio, stopAudio } from "@/lib/audioPreview";

interface MusicOption {
  id: string;
  name: string;
  description: string;
}

interface MusicSelectorProps {
  value: string;
  onChange: (id: string) => void;
}

const OPTIONS: MusicOption[] = [
  {
    id: "soft-piano",
    name: "Soft Piano",
    description: "Gentle, intimate keys for quiet reflection.",
  },
  {
    id: "warm-acoustic",
    name: "Warm Acoustic",
    description: "Soothing acoustic guitar, warm and grounded.",
  },
  {
    id: "strings-reflection",
    name: "Strings & Reflection",
    description: "Lush strings for a dignified farewell.",
  },
];

export function MusicSelector({ value, onChange }: MusicSelectorProps) {
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const handleTogglePlay = (id: string) => {
    if (playing === id) {
      stopAudio();
      setPlaying(null);
    } else {
      playAudio(id);
      setPlaying(id);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {OPTIONS.map((option) => {
        const active = value === option.id;
        const isPlaying = playing === option.id;
        return (
          <div
            key={option.id}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (active) return;
              onChange(option.id);
              stopAudio();
              setPlaying(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (active) return;
                onChange(option.id);
                stopAudio();
                setPlaying(null);
              }
            }}
            className={`flex cursor-pointer flex-col items-start gap-2 rounded-xl border px-4 py-4 text-left transition-colors ${active
                ? "border-gold bg-charcoal/5"
                : "border-hairline bg-card hover:bg-charcoal/3"
              }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-charcoal">{option.name}</span>
              {active && (
                <span className="rounded-full border border-gold bg-gold px-1.5 py-0.5 text-[10px] text-white font-medium">
                  Selected
                </span>
              )}
            </div>
            <p className="text-xs text-stone leading-none">{option.description}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleTogglePlay(option.id);
              }}
              className="mt-2 inline-flex items-center rounded-md border border-hairline bg-card px-2.5 py-1 text-[11px] font-medium text-charcoal transition-colors hover:bg-charcoal/5"
            >
              {isPlaying ? (
                <>
                  <Pause size={12} className="mr-1.5" />
                  Pause preview
                </>
              ) : (
                <>
                  <Play size={12} className="mr-1.5" />
                  Play preview
                </>
              )}
            </button>
            {isPlaying && (
              <div className="mt-1.5 flex items-center gap-1">
                <span className="w-1 h-1.5 rounded-full bg-gold animate-pulse" />
                <span
                  className="w-1 h-1.5 rounded-full bg-gold animate-pulse"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-1 h-1.5 rounded-full bg-gold animate-pulse"
                  style={{ animationDelay: "300ms" }}
                />
                <span className="text-[10px] text-stone ml-1">Previewing…</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}